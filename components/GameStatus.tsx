import { GameState } from "@/types/game";
import Piece from "./Piece";

interface GameStatusProps {
  state: GameState;
  onReset: () => void;
}

function formatAttributes(attrs: string[]): string {
  if (attrs.length === 1) return attrs[0];
  if (attrs.length === 2) return `${attrs[0]} and ${attrs[1]}`;
  return attrs.slice(0, -1).join(", ") + ", and " + attrs[attrs.length - 1];
}

export default function GameStatus({ state, onReset }: GameStatusProps) {
  const { currentPlayer, phase, winner, isDraw, selectedPiece, winningAttributes } = state;

  return (
    <div className="bg-gray-800 p-4 rounded-lg text-white text-center">
      {winner ? (
        <div>
          <h2 className="text-2xl font-bold text-green-400 mb-2">
            Player {winner} Wins!
          </h2>
          <p className="text-gray-300">
            Four in a row: all {formatAttributes(winningAttributes)}
          </p>
        </div>
      ) : isDraw ? (
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-2">Draw!</h2>
          <p className="text-gray-300">All pieces placed, no winner.</p>
        </div>
      ) : (
        <div>
          <h2 className="text-xl font-semibold mb-2">
            Player {currentPlayer}&apos;s Turn
          </h2>
          {phase === "selecting" ? (
            <p className="text-gray-300">Select a piece for your opponent</p>
          ) : (
            <div>
              <p className="text-gray-300 mb-2">Place this piece on the board:</p>
              {selectedPiece && (
                <div className="flex justify-center">
                  <Piece piece={selectedPiece} />
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <button
        onClick={onReset}
        className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
      >
        New Game
      </button>
    </div>
  );
}
