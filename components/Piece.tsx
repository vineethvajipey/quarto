import { Piece as PieceType } from "@/types/game";

interface PieceProps {
  piece: PieceType;
  onClick?: () => void;
  selected?: boolean;
  size?: "small" | "normal";
}

export default function Piece({
  piece,
  onClick,
  selected = false,
  size = "normal",
}: PieceProps) {
  const { isBlack, isTall, isSquare, hasHole } = piece.attributes;

  // Container size
  const containerSize = size === "small" ? 44 : 64;

  // Piece size - tall pieces are larger, short pieces are smaller
  // Both width and height are the same for symmetry
  const pieceSize = size === "small"
    ? (isTall ? 38 : 28)
    : (isTall ? 54 : 40);

  // Hole size proportional to piece
  const holeSize = pieceSize * 0.4;

  // Wood colors for pieces
  const darkWood = {
    base: "linear-gradient(145deg, #1a0f0a 0%, #2c1810 50%, #1a0f0a 100%)",
    hole: "#0d0705",
    border: "#3d2418",
    shadow: "rgba(0,0,0,0.6)",
  };

  const lightWood = {
    base: "linear-gradient(145deg, #f5e6d3 0%, #d4a574 50%, #e8d4b8 100%)",
    hole: "#c4956a",
    border: "#a67c52",
    shadow: "rgba(139,90,43,0.4)",
  };

  const colors = isBlack ? darkWood : lightWood;

  return (
    <div
      onClick={onClick}
      className={`
        flex items-center justify-center transition-all duration-200
        ${onClick ? "cursor-pointer hover:scale-110 active:scale-105" : ""}
      `}
      style={{ width: containerSize, height: containerSize }}
    >
      <div
        className={`
          flex items-center justify-center
          ${isSquare ? "rounded-lg" : "rounded-full"}
        `}
        style={{
          width: pieceSize,
          height: pieceSize,
          background: colors.base,
          border: `2px solid ${colors.border}`,
          boxShadow: selected
            ? `0 0 0 3px #daa520, 0 4px 12px ${colors.shadow}, inset 0 1px 2px rgba(255,255,255,0.2)`
            : `0 4px 8px ${colors.shadow}, inset 0 1px 2px rgba(255,255,255,0.15), inset 0 -1px 2px rgba(0,0,0,0.2)`,
        }}
      >
        {hasHole && (
          <div
            className={`${isSquare ? "rounded-md" : "rounded-full"}`}
            style={{
              width: holeSize,
              height: holeSize,
              backgroundColor: colors.hole,
              boxShadow: `inset 0 2px 4px rgba(0,0,0,0.5), inset 0 -1px 2px rgba(255,255,255,0.1)`,
              border: `1px solid ${isBlack ? "#0a0604" : "#8b5a2b"}`,
            }}
          />
        )}
      </div>
    </div>
  );
}
