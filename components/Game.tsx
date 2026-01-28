"use client";

import { useReducer } from "react";
import { GameState, GameAction, Piece } from "@/types/game";
import {
  createInitialState,
  selectPiece,
  placePiece,
} from "@/lib/game-logic";
import Board from "./Board";
import PiecePool from "./PiecePool";
import GameStatus from "./GameStatus";

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "SELECT_PIECE":
      return selectPiece(state, action.piece);
    case "PLACE_PIECE":
      return placePiece(state, action.row, action.col);
    case "RESET_GAME":
      return createInitialState();
    default:
      return state;
  }
}

export default function Game() {
  const [state, dispatch] = useReducer(gameReducer, null, createInitialState);

  const handlePieceSelect = (piece: Piece) => {
    dispatch({ type: "SELECT_PIECE", piece });
  };

  const handleCellClick = (row: number, col: number) => {
    dispatch({ type: "PLACE_PIECE", row, col });
  };

  const handleReset = () => {
    dispatch({ type: "RESET_GAME" });
  };

  const isGameOver = state.winner !== null || state.isDraw;

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Quarto
        </h1>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="flex flex-col items-center gap-6">
            <Board
              board={state.board}
              onCellClick={handleCellClick}
              canPlace={state.phase === "placing" && !isGameOver}
            />
          </div>

          <div className="flex flex-col gap-6">
            <GameStatus state={state} onReset={handleReset} />
            <PiecePool
              pieces={state.availablePieces}
              onPieceClick={handlePieceSelect}
              selectedPiece={state.selectedPiece}
              canSelect={state.phase === "selecting" && !isGameOver}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
