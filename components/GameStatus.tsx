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
    <div
      className="p-5 rounded-lg text-center"
      style={{
        background: "linear-gradient(145deg, #5c3d2e 0%, #4a2c17 50%, #3d2418 100%)",
        boxShadow: `
          6px 6px 16px rgba(0,0,0,0.4),
          -2px -2px 6px rgba(255,255,255,0.03),
          inset 0 0 20px rgba(0,0,0,0.15)
        `,
        border: "2px solid #6b3d22",
      }}
    >
      {winner ? (
        <div>
          <h2
            className="text-2xl font-bold mb-2"
            style={{ color: "#daa520", fontFamily: "var(--font-cinzel), serif" }}
          >
            Player {winner} Wins!
          </h2>
          <p style={{ color: "#d4a574" }}>
            Four in a row: all {formatAttributes(winningAttributes)}
          </p>
        </div>
      ) : isDraw ? (
        <div>
          <h2
            className="text-2xl font-bold mb-2"
            style={{ color: "#a67c52", fontFamily: "var(--font-cinzel), serif" }}
          >
            Draw!
          </h2>
          <p style={{ color: "#d4a574" }}>All pieces placed, no winner.</p>
        </div>
      ) : (
        <div>
          <h2
            className="text-xl font-semibold mb-2"
            style={{ color: "#f5e6d3", fontFamily: "var(--font-cinzel), serif" }}
          >
            Player {currentPlayer}&apos;s Turn
          </h2>
          {phase === "selecting" ? (
            <p style={{ color: "#d4a574" }}>Select a piece for your opponent</p>
          ) : (
            <div>
              <p className="mb-3" style={{ color: "#d4a574" }}>
                Place this piece on the board:
              </p>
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
        className="mt-5 px-6 py-2.5 rounded-md font-semibold transition-all duration-200 hover:brightness-110 active:scale-95"
        style={{
          background: "linear-gradient(145deg, #8b5a2b 0%, #6b3d22 100%)",
          color: "#f5e6d3",
          border: "2px solid #a67c52",
          fontFamily: "var(--font-cinzel), serif",
          boxShadow: "3px 3px 8px rgba(0,0,0,0.3)",
        }}
      >
        New Game
      </button>
    </div>
  );
}
