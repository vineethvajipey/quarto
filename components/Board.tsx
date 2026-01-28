import { Board as BoardType } from "@/types/game";
import BoardCell from "./BoardCell";

interface BoardProps {
  board: BoardType;
  onCellClick: (row: number, col: number) => void;
  canPlace: boolean;
}

export default function Board({ board, onCellClick, canPlace }: BoardProps) {
  return (
    <div
      className="grid grid-cols-4 gap-1 p-4 rounded-lg"
      style={{
        background: "linear-gradient(145deg, #6b3d22 0%, #4a2c17 50%, #3d2418 100%)",
        boxShadow: `
          8px 8px 20px rgba(0,0,0,0.5),
          -2px -2px 8px rgba(255,255,255,0.05),
          inset 0 0 30px rgba(0,0,0,0.2)
        `,
        border: "3px solid #8b5a2b",
      }}
    >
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
