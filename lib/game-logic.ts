import { Piece, Board, GameState, WinningAttribute } from "@/types/game";

// Convert piece ID (0-15) to attributes
export function createPiece(id: number): Piece {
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

// Create all 16 pieces
export function createAllPieces(): Piece[] {
  return Array.from({ length: 16 }, (_, i) => createPiece(i));
}

// Create empty 4x4 board
export function createEmptyBoard(): Board {
  return Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => null));
}

// Create initial game state
export function createInitialState(): GameState {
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

// All 10 lines to check for wins (4 rows, 4 columns, 2 diagonals)
const LINES: [number, number][][] = [
  // Rows
  [[0, 0], [0, 1], [0, 2], [0, 3]],
  [[1, 0], [1, 1], [1, 2], [1, 3]],
  [[2, 0], [2, 1], [2, 2], [2, 3]],
  [[3, 0], [3, 1], [3, 2], [3, 3]],
  // Columns
  [[0, 0], [1, 0], [2, 0], [3, 0]],
  [[0, 1], [1, 1], [2, 1], [3, 1]],
  [[0, 2], [1, 2], [2, 2], [3, 2]],
  [[0, 3], [1, 3], [2, 3], [3, 3]],
  // Diagonals
  [[0, 0], [1, 1], [2, 2], [3, 3]],
  [[0, 3], [1, 2], [2, 1], [3, 0]],
];

// Check if 4 pieces share common attributes, return which ones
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

// Check if there's a winner on the board, return winning attributes
export function checkWin(board: Board): WinningAttribute[] {
  for (const line of LINES) {
    const pieces: Piece[] = [];
    for (const [row, col] of line) {
      const piece = board[row][col];
      if (piece === null) break;
      pieces.push(piece);
    }
    if (pieces.length === 4) {
      const winningAttrs = getLineWinningAttributes(pieces);
      if (winningAttrs.length > 0) {
        return winningAttrs;
      }
    }
  }
  return [];
}

// Check if board is full (draw condition)
export function isBoardFull(board: Board): boolean {
  return board.every((row) => row.every((cell) => cell !== null));
}

// Select a piece for opponent to place
export function selectPiece(state: GameState, piece: Piece): GameState {
  if (state.phase !== "selecting" || state.winner || state.isDraw) {
    return state;
  }

  if (!state.availablePieces.find((p) => p.id === piece.id)) {
    return state;
  }

  return {
    ...state,
    selectedPiece: piece,
    availablePieces: state.availablePieces.filter((p) => p.id !== piece.id),
    phase: "placing",
    currentPlayer: state.currentPlayer === 1 ? 2 : 1,
  };
}

// Place the selected piece on the board
export function placePiece(
  state: GameState,
  row: number,
  col: number
): GameState {
  if (state.phase !== "placing" || !state.selectedPiece || state.winner || state.isDraw) {
    return state;
  }

  if (state.board[row][col] !== null) {
    return state;
  }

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
