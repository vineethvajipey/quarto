import type * as Party from "partykit/server";
import type { RoomState, ClientMessage, ServerMessage, PlayerNumber } from "../types/multiplayer";
import type { GameState, Piece } from "../types/game";

// Inline game logic to avoid module resolution issues in PartyKit
function createPiece(id: number): Piece {
  return {
    id,
    attributes: {
      isBlack: (id & 1) !== 0,
      isTall: (id & 2) !== 0,
      isSquare: (id & 4) !== 0,
      hasHole: (id & 8) !== 0,
    },
  };
}

function createAllPieces(): Piece[] {
  return Array.from({ length: 16 }, (_, i) => createPiece(i));
}

function createEmptyBoard(): (Piece | null)[][] {
  return Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => null));
}

function createInitialState(): GameState {
  return {
    board: createEmptyBoard(),
    availablePieces: createAllPieces(),
    selectedPiece: null,
    currentPlayer: 1,
    phase: "selecting",
    winner: null,
    winningAttributes: [],
    isDraw: false,
  };
}

const LINES: [number, number][][] = [
  [[0, 0], [0, 1], [0, 2], [0, 3]],
  [[1, 0], [1, 1], [1, 2], [1, 3]],
  [[2, 0], [2, 1], [2, 2], [2, 3]],
  [[3, 0], [3, 1], [3, 2], [3, 3]],
  [[0, 0], [1, 0], [2, 0], [3, 0]],
  [[0, 1], [1, 1], [2, 1], [3, 1]],
  [[0, 2], [1, 2], [2, 2], [3, 2]],
  [[0, 3], [1, 3], [2, 3], [3, 3]],
  [[0, 0], [1, 1], [2, 2], [3, 3]],
  [[0, 3], [1, 2], [2, 1], [3, 0]],
];

type WinningAttribute = "black" | "white" | "tall" | "short" | "square" | "round" | "hollow" | "solid";

function getLineWinningAttributes(pieces: Piece[]): WinningAttribute[] {
  if (pieces.length !== 4) return [];
  const attrs = pieces.map((p) => p.attributes);
  const winning: WinningAttribute[] = [];
  if (attrs.every((a) => a.isBlack)) winning.push("black");
  if (attrs.every((a) => !a.isBlack)) winning.push("white");
  if (attrs.every((a) => a.isTall)) winning.push("tall");
  if (attrs.every((a) => !a.isTall)) winning.push("short");
  if (attrs.every((a) => a.isSquare)) winning.push("square");
  if (attrs.every((a) => !a.isSquare)) winning.push("round");
  if (attrs.every((a) => a.hasHole)) winning.push("hollow");
  if (attrs.every((a) => !a.hasHole)) winning.push("solid");
  return winning;
}

function checkWin(board: (Piece | null)[][]): WinningAttribute[] {
  for (const line of LINES) {
    const pieces: Piece[] = [];
    for (const [row, col] of line) {
      const piece = board[row][col];
      if (piece === null) break;
      pieces.push(piece);
    }
    if (pieces.length === 4) {
      const winningAttrs = getLineWinningAttributes(pieces);
      if (winningAttrs.length > 0) return winningAttrs;
    }
  }
  return [];
}

function isBoardFull(board: (Piece | null)[][]): boolean {
  return board.every((row) => row.every((cell) => cell !== null));
}

function selectPiece(state: GameState, piece: Piece): GameState {
  if (state.phase !== "selecting" || state.winner || state.isDraw) return state;
  if (!state.availablePieces.find((p) => p.id === piece.id)) return state;
  return {
    ...state,
    selectedPiece: piece,
    availablePieces: state.availablePieces.filter((p) => p.id !== piece.id),
    phase: "placing",
    currentPlayer: state.currentPlayer === 1 ? 2 : 1,
  };
}

function placePiece(state: GameState, row: number, col: number): GameState {
  if (state.phase !== "placing" || !state.selectedPiece || state.winner || state.isDraw) return state;
  if (state.board[row][col] !== null) return state;
  const newBoard = state.board.map((r, ri) =>
    r.map((c, ci) => (ri === row && ci === col ? state.selectedPiece : c))
  );
  const winningAttributes = checkWin(newBoard);
  const hasWinner = winningAttributes.length > 0;
  const isDraw = !hasWinner && isBoardFull(newBoard);
  return {
    ...state,
    board: newBoard,
    selectedPiece: null,
    phase: "selecting",
    winner: hasWinner ? state.currentPlayer : null,
    winningAttributes,
    isDraw,
  };
}

export default class QuartoRoom implements Party.Server {
  roomState: RoomState;

  constructor(readonly room: Party.Room) {
    this.roomState = {
      gameState: createInitialState(),
      players: { 1: null, 2: null },
    };
  }

  getPlayerNumber(connectionId: string): PlayerNumber | null {
    if (this.roomState.players[1] === connectionId) return 1;
    if (this.roomState.players[2] === connectionId) return 2;
    return null;
  }

  assignPlayer(connectionId: string): PlayerNumber | null {
    if (this.roomState.players[1] === null) {
      this.roomState.players[1] = connectionId;
      return 1;
    }
    if (this.roomState.players[2] === null) {
      this.roomState.players[2] = connectionId;
      return 2;
    }
    return null; // Room is full, spectator
  }

  removePlayer(connectionId: string): PlayerNumber | null {
    const playerNumber = this.getPlayerNumber(connectionId);
    if (playerNumber) {
      this.roomState.players[playerNumber] = null;
    }
    return playerNumber;
  }

  broadcast(message: ServerMessage, exclude?: string[]) {
    const data = JSON.stringify(message);
    for (const conn of this.room.getConnections()) {
      if (!exclude || !exclude.includes(conn.id)) {
        conn.send(data);
      }
    }
  }

  sendToConnection(connectionId: string, message: ServerMessage) {
    const conn = this.room.getConnection(connectionId);
    if (conn) {
      conn.send(JSON.stringify(message));
    }
  }

  onConnect(conn: Party.Connection) {
    const playerNumber = this.assignPlayer(conn.id);

    // Send current state to the new connection
    this.sendToConnection(conn.id, {
      type: "SYNC",
      roomState: this.roomState,
      playerNumber,
    });

    // Notify others if a player joined
    if (playerNumber) {
      this.broadcast({ type: "PLAYER_JOINED", playerNumber }, [conn.id]);
    }
  }

  onClose(conn: Party.Connection) {
    const playerNumber = this.removePlayer(conn.id);
    if (playerNumber) {
      this.broadcast({ type: "PLAYER_LEFT", playerNumber });
    }
  }

  onMessage(message: string, sender: Party.Connection) {
    const playerNumber = this.getPlayerNumber(sender.id);
    if (!playerNumber) {
      this.sendToConnection(sender.id, {
        type: "ERROR",
        message: "You are a spectator",
      });
      return;
    }

    let parsed: ClientMessage;
    try {
      parsed = JSON.parse(message);
    } catch {
      return;
    }

    const { gameState } = this.roomState;

    // Validate it's the player's turn
    if (parsed.type !== "RESET_GAME") {
      const isSelectingPhase = gameState.phase === "selecting";
      const isPlacingPhase = gameState.phase === "placing";

      if (isSelectingPhase && playerNumber !== gameState.currentPlayer) {
        this.sendToConnection(sender.id, {
          type: "ERROR",
          message: "Not your turn to select",
        });
        return;
      }

      if (isPlacingPhase && playerNumber !== gameState.currentPlayer) {
        this.sendToConnection(sender.id, {
          type: "ERROR",
          message: "Not your turn to place",
        });
        return;
      }
    }

    // Apply the action
    switch (parsed.type) {
      case "SELECT_PIECE":
        this.roomState.gameState = selectPiece(gameState, parsed.piece);
        break;
      case "PLACE_PIECE":
        this.roomState.gameState = placePiece(gameState, parsed.row, parsed.col);
        break;
      case "RESET_GAME":
        this.roomState.gameState = createInitialState();
        break;
    }

    // Broadcast new state to all
    for (const conn of this.room.getConnections()) {
      this.sendToConnection(conn.id, {
        type: "SYNC",
        roomState: this.roomState,
        playerNumber: this.getPlayerNumber(conn.id),
      });
    }
  }
}
