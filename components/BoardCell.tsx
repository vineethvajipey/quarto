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
        w-20 h-20 border border-gray-600 flex items-center justify-center
        ${canPlace && !piece ? "bg-green-900/30 hover:bg-green-900/50 cursor-pointer" : "bg-gray-700"}
        ${piece ? "cursor-default" : ""}
        transition-colors
      `}
    >
      {piece && <Piece piece={piece} />}
    </div>
  );
}
