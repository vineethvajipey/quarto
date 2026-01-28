"use client";

import { usePartyRoom, selectPieceAction, placePieceAction, resetGameAction } from "@/lib/use-party";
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

  // Show lobby if waiting for players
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
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <a
            href="/"
            className="text-gray-400 hover:text-gray-300 transition-colors"
          >
            Leave Room
          </a>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white">Quarto</h1>
            <p className="text-gray-500 text-sm">Room: {roomCode}</p>
          </div>
          <ConnectionStatus
            isConnected={isConnected}
            opponentConnected={opponentConnected}
          />
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-900/50 border border-red-700 rounded-lg text-red-300 text-center">
            {error}
          </div>
        )}

        <div className="mb-4 text-center">
          <span
            className={`inline-block px-4 py-2 rounded-lg font-medium ${
              isMyTurn
                ? "bg-green-600 text-white"
                : "bg-gray-700 text-gray-300"
            }`}
          >
            {playerNumber
              ? `You are Player ${playerNumber}`
              : "Spectating"}
            {!isGameOver && (isMyTurn ? " - Your turn!" : " - Opponent's turn")}
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="flex flex-col items-center gap-6">
            <Board
              board={gameState.board}
              onCellClick={handleCellClick}
              canPlace={isMyTurn && gameState.phase === "placing" && !isGameOver}
            />
          </div>

          <div className="flex flex-col gap-6">
            <GameStatus state={gameState} onReset={handleReset} />
            <PiecePool
              pieces={gameState.availablePieces}
              onPieceClick={handlePieceSelect}
              selectedPiece={gameState.selectedPiece}
              canSelect={isMyTurn && gameState.phase === "selecting" && !isGameOver}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
