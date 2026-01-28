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
    <div className="bg-gray-800 p-4 rounded-lg">
      <h3 className="text-white text-sm font-semibold mb-3 text-center">
        Available Pieces
      </h3>
      <div className="grid grid-cols-4 gap-2">
        {pieces.map((piece) => (
          <div
            key={piece.id}
            className={`
              p-1 rounded
              ${canSelect ? "hover:bg-gray-700" : "opacity-50"}
            `}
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
        <p className="text-gray-400 text-sm text-center">No pieces left</p>
      )}
    </div>
  );
}
