export interface PieceAttributes {
  isBlack: boolean;
  isTall: boolean;
  isSquare: boolean;
  hasHole: boolean;
}

export interface Piece {
  id: number; // 0-15
  attributes: PieceAttributes;
}

export type Board = (Piece | null)[][];

export type WinningAttribute =
  | "black"
  | "white"
  | "tall"
  | "short"
  | "square"
  | "round"
  | "hollow"
  | "solid";

export interface GameState {
  board: Board;
  availablePieces: Piece[];
  selectedPiece: Piece | null;
  currentPlayer: 1 | 2;
  phase: "selecting" | "placing";
  winner: 1 | 2 | null;
  winningAttributes: WinningAttribute[];
  isDraw: boolean;
}

export type GameAction =
  | { type: "SELECT_PIECE"; piece: Piece }
  | { type: "PLACE_PIECE"; row: number; col: number }
  | { type: "RESET_GAME" };
