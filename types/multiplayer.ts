import { GameState, Piece } from "./game";

export type PlayerNumber = 1 | 2;

export interface RoomState {
  gameState: GameState;
  players: {
    1: string | null; // connection id
    2: string | null;
  };
}

// Messages from client to server
export type ClientMessage =
  | { type: "SELECT_PIECE"; piece: Piece }
  | { type: "PLACE_PIECE"; row: number; col: number }
  | { type: "RESET_GAME" };

// Messages from server to client
export type ServerMessage =
  | { type: "SYNC"; roomState: RoomState; playerNumber: PlayerNumber | null }
  | { type: "PLAYER_JOINED"; playerNumber: PlayerNumber }
  | { type: "PLAYER_LEFT"; playerNumber: PlayerNumber }
  | { type: "ERROR"; message: string };
