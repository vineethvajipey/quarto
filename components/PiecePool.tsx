import { Piece as PieceType } from "@/types/game";
import Piece from "./Piece";

interface PiecePoolProps {
  pieces: PieceType[];
  onPieceClick: (piece: PieceType) => void;
  selectedPiece: PieceType | null;
  canSelect: boolean;
}

export default function PiecePool({
  pieces,
  onPieceClick,
  selectedPiece,
  canSelect,
}: PiecePoolProps) {
  return (
    <div
      className="p-5 rounded-lg"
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
      <h3
        className="text-sm font-semibold mb-4 text-center tracking-widest uppercase"
        style={{ color: "#d4a574", fontFamily: "var(--font-cinzel), serif" }}
      >
        Available Pieces
      </h3>
      <div className="grid grid-cols-4 gap-3">
        {pieces.map((piece) => (
          <div
            key={piece.id}
            className={`
              flex items-center justify-center p-1 rounded-md transition-all duration-200
              ${canSelect ? "hover:brightness-125" : "opacity-50"}
            `}
            style={{
              background: canSelect
                ? "linear-gradient(145deg, #3d2418 0%, #2c1810 100%)"
                : "transparent",
            }}
          >
            <Piece
              piece={piece}
              onClick={canSelect ? () => onPieceClick(piece) : undefined}
              selected={selectedPiece?.id === piece.id}
              size="small"
            />
          </div>
        ))}
      </div>
      {pieces.length === 0 && (
        <p className="text-sm text-center" style={{ color: "#a67c52" }}>
          No pieces remaining
        </p>
      )}
    </div>
  );
}
