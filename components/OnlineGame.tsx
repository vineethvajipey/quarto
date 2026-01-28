"use client";

import {
  usePartyRoom,
  selectPieceAction,
  placePieceAction,
  resetGameAction,
} from "@/lib/use-party";
import type { Piece } from "@/types/game";
import Board from "./Board";
import PiecePool from "./PiecePool";
import GameStatus from "./GameStatus";
import ConnectionStatus from "./ConnectionStatus";
import RoomLobby from "./RoomLobby";

interface OnlineGameProps {
  roomCode: string;
}

export default function OnlineGame({ roomCode }: OnlineGameProps) {
  const {
    roomState,
    playerNumber,
    isConnected,
    opponentConnected,
    sendAction,
    error,
  } = usePartyRoom(roomCode);

  const { gameState, players } = roomState;
  const bothPlayersConnected = players[1] !== null && players[2] !== null;

  if (!bothPlayersConnected) {
    return (
      <RoomLobby
        roomCode={roomCode}
        playerNumber={playerNumber}
        player1Connected={players[1] !== null}
        player2Connected={players[2] !== null}
      />
    );
  }

  const isGameOver = gameState.winner !== null || gameState.isDraw;
  const isMyTurn = playerNumber === gameState.currentPlayer;

  const handlePieceSelect = (piece: Piece) => {
    if (!isMyTurn || gameState.phase !== "selecting") return;
    sendAction(selectPieceAction(piece));
  };

  const handleCellClick = (row: number, col: number) => {
    if (!isMyTurn || gameState.phase !== "placing") return;
    sendAction(placePieceAction(row, col));
  };

  const handleReset = () => {
    sendAction(resetGameAction());
  };

  return (
    <div
      className="min-h-screen py-10"
      style={{
        background:
          "linear-gradient(135deg, #2c1810 0%, #1a0f0a 50%, #2c1810 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <a
            href="/"
            className="transition-colors hover:brightness-125"
            style={{ color: "#6b3d22" }}
          >
            Leave Room
          </a>
          <div className="text-center">
            <h1
              className="text-3xl font-bold tracking-wider"
              style={{
                color: "#d4a574",
                fontFamily: "var(--font-cinzel), serif",
                textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
              }}
            >
              Quarto
            </h1>
            <p className="text-sm" style={{ color: "#6b3d22" }}>
              Room: {roomCode}
            </p>
          </div>
          <ConnectionStatus
            isConnected={isConnected}
            opponentConnected={opponentConnected}
          />
        </div>

        {error && (
          <div
            className="mb-4 p-3 rounded-lg text-center"
            style={{
              background: "rgba(139,58,58,0.3)",
              border: "1px solid #8b3a3a",
              color: "#e57373",
            }}
          >
            {error}
          </div>
        )}

        <div className="mb-6 text-center">
          <span
            className="inline-block px-5 py-2.5 rounded-lg font-medium"
            style={{
              background: isMyTurn
                ? "linear-gradient(145deg, #2d6a4f 0%, #1a4d2e 100%)"
                : "linear-gradient(145deg, #4a2c17 0%, #3d2418 100%)",
              color: isMyTurn ? "#f5e6d3" : "#a67c52",
              border: isMyTurn ? "2px solid #3d8b68" : "2px solid #6b3d22",
              fontFamily: "var(--font-cinzel), serif",
              boxShadow: "3px 3px 8px rgba(0,0,0,0.3)",
            }}
          >
            {playerNumber ? `You are Player ${playerNumber}` : "Spectating"}
            {!isGameOver &&
              (isMyTurn ? " - Your turn!" : " - Opponent's turn")}
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="flex flex-col items-center gap-6">
            <Board
              board={gameState.board}
              onCellClick={handleCellClick}
              canPlace={
                isMyTurn && gameState.phase === "placing" && !isGameOver
              }
            />
          </div>

          <div className="flex flex-col gap-6">
            <GameStatus state={gameState} onReset={handleReset} />
            <PiecePool
              pieces={gameState.availablePieces}
              onPieceClick={handlePieceSelect}
              selectedPiece={gameState.selectedPiece}
              canSelect={
                isMyTurn && gameState.phase === "selecting" && !isGameOver
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
