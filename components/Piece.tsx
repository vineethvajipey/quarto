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

  const baseSize = size === "small" ? 40 : 60;
  const height = isTall ? baseSize : baseSize * 0.6;
  const width = baseSize * 0.8;

  return (
    <div
      onClick={onClick}
      className={`
        flex items-center justify-center cursor-pointer transition-all
        ${selected ? "ring-4 ring-blue-500 ring-offset-2" : ""}
        ${onClick ? "hover:scale-110" : ""}
      `}
      style={{ width: baseSize, height: baseSize }}
    >
      <div
        className={`
          flex items-center justify-center
          ${isBlack ? "bg-gray-800" : "bg-gray-200"}
          ${isSquare ? "rounded-none" : "rounded-full"}
          border-2 border-gray-400
        `}
        style={{ width, height }}
      >
        {hasHole && (
          <div
            className={`
              ${isBlack ? "bg-gray-900" : "bg-white"}
              ${isSquare ? "rounded-none" : "rounded-full"}
              border border-gray-400
            `}
            style={{ width: width * 0.4, height: height * 0.4 }}
          />
        )}
      </div>
    </div>
  );
}
