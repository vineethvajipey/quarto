import { Board as BoardType } from "@/types/game";
import BoardCell from "./BoardCell";

interface BoardProps {
  board: BoardType;
  onCellClick: (row: number, col: number) => void;
  canPlace: boolean;
}

export default function Board({ board, onCellClick, canPlace }: BoardProps) {
  return (
    <div className="grid grid-cols-4 gap-1 bg-gray-800 p-2 rounded-lg">
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <BoardCell
            key={`${rowIndex}-${colIndex}`}
            piece={cell}
            onClick={() => onCellClick(rowIndex, colIndex)}
            canPlace={canPlace}
          />
        ))
      )}
    </div>
  );
}
