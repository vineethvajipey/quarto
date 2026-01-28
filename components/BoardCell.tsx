import { Piece as PieceType } from "@/types/game";
import Piece from "./Piece";

interface BoardCellProps {
  piece: PieceType | null;
  onClick: () => void;
  canPlace: boolean;
}

export default function BoardCell({ piece, onClick, canPlace }: BoardCellProps) {
  return (
    <div
      onClick={onClick}
      className={`
        w-20 h-20 flex items-center justify-center rounded-sm
        transition-all duration-200
        ${canPlace && !piece
          ? "cursor-pointer hover:brightness-110"
          : ""
        }
        ${piece ? "cursor-default" : ""}
      `}
      style={{
        background: canPlace && !piece
          ? "linear-gradient(145deg, #2d6a4f 0%, #1a4d2e 100%)"
          : "linear-gradient(145deg, #5c3d2e 0%, #4a2c17 50%, #3d2418 100%)",
        boxShadow: `
          inset 3px 3px 6px rgba(0,0,0,0.4),
          inset -2px -2px 4px rgba(255,255,255,0.05)
        `,
        border: "1px solid #2c1810",
      }}
    >
      {piece && <Piece piece={piece} />}
    </div>
  );
}
