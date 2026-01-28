"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import PartySocket from "partysocket";
import type { RoomState, ClientMessage, ServerMessage, PlayerNumber } from "@/types/multiplayer";
import type { Piece } from "@/types/game";
import { createInitialState } from "./game-logic";

const PARTYKIT_HOST = process.env.NEXT_PUBLIC_PARTYKIT_HOST || "localhost:1999";

export interface UsePartyRoomResult {
  roomState: RoomState;
  playerNumber: PlayerNumber | null;
  isConnected: boolean;
  opponentConnected: boolean;
  sendAction: (action: ClientMessage) => void;
  error: string | null;
}

export function usePartyRoom(roomCode: string): UsePartyRoomResult {
  const [roomState, setRoomState] = useState<RoomState>({
    gameState: createInitialState(),
    players: { 1: null, 2: null },
  });
  const [playerNumber, setPlayerNumber] = useState<PlayerNumber | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const socketRef = useRef<PartySocket | null>(null);

  useEffect(() => {
    const socket = new PartySocket({
      host: PARTYKIT_HOST,
      room: roomCode,
    });

    socketRef.current = socket;

    socket.addEventListener("open", () => {
      setIsConnected(true);
      setError(null);
    });

    socket.addEventListener("close", () => {
      setIsConnected(false);
    });

    socket.addEventListener("error", () => {
      setError("Connection error");
    });

    socket.addEventListener("message", (event) => {
      const message: ServerMessage = JSON.parse(event.data);

      switch (message.type) {
        case "SYNC":
          setRoomState(message.roomState);
          setPlayerNumber(message.playerNumber);
          break;
        case "PLAYER_JOINED":
          setRoomState((prev) => ({
            ...prev,
            players: {
              ...prev.players,
              [message.playerNumber]: "connected",
            },
          }));
          break;
        case "PLAYER_LEFT":
          setRoomState((prev) => ({
            ...prev,
            players: {
              ...prev.players,
              [message.playerNumber]: null,
            },
          }));
          break;
        case "ERROR":
          setError(message.message);
          break;
      }
    });

    return () => {
      socket.close();
      socketRef.current = null;
    };
  }, [roomCode]);

  const sendAction = useCallback((action: ClientMessage) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify(action));
    }
  }, []);

  const opponentConnected =
    playerNumber === 1
      ? roomState.players[2] !== null
      : playerNumber === 2
      ? roomState.players[1] !== null
      : false;

  return {
    roomState,
    playerNumber,
    isConnected,
    opponentConnected,
    sendAction,
    error,
  };
}

export function selectPieceAction(piece: Piece): ClientMessage {
  return { type: "SELECT_PIECE", piece };
}

export function placePieceAction(row: number, col: number): ClientMessage {
  return { type: "PLACE_PIECE", row, col };
}

export function resetGameAction(): ClientMessage {
  return { type: "RESET_GAME" };
}
