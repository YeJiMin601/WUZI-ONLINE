import { BOARD_SIZE, type Board, type WinningLine } from '@shared/types';
import {
  STAR_POINTS,
  intersectionPercent,
} from '../utils/boardLayout';

interface BoardProps {
  board: Board;
  winningLine: WinningLine | null;
  disabled: boolean;
  onCellClick: (x: number, y: number) => void;
}

function isWinningCell(
  x: number,
  y: number,
  winningLine: WinningLine | null,
): boolean {
  if (!winningLine) return false;
  return winningLine.cells.some((cell) => cell.x === x && cell.y === y);
}

export function Board({ board, winningLine, disabled, onCellClick }: BoardProps) {
  const lastMove = findLastMove(board);

  return (
    <div className="board-wrapper">
      <div className="board">
        <div className="board-surface">
          {STAR_POINTS.map(({ x, y }) => {
            const pos = intersectionPercent(x, y);
            return (
              <span
                key={`star-${x}-${y}`}
                className="star-point"
                style={{ left: pos.left, top: pos.top }}
                aria-hidden
              />
            );
          })}

          {board.map((row, y) =>
            row.map((cell, x) => {
              const pos = intersectionPercent(x, y);
              const isLast =
                lastMove !== null && lastMove.x === x && lastMove.y === y;
              const isWin = isWinningCell(x, y, winningLine);

              return (
                <button
                  key={`${x}-${y}`}
                  type="button"
                  className={[
                    'intersection',
                    cell === 1 ? 'stone-black' : '',
                    cell === 2 ? 'stone-white' : '',
                    isLast ? 'last-move' : '',
                    isWin ? 'winning-cell' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{ left: pos.left, top: pos.top }}
                  disabled={disabled || cell !== 0}
                  onClick={() => onCellClick(x, y)}
                  aria-label={
                    cell === 0
                      ? `空位 ${x + 1}, ${y + 1}`
                      : cell === 1
                        ? `黑子 ${x + 1}, ${y + 1}`
                        : `白子 ${x + 1}, ${y + 1}`
                  }
                />
              );
            }),
          )}
        </div>
      </div>
    </div>
  );
}

function findLastMove(board: Board): { x: number; y: number } | null {
  for (let y = BOARD_SIZE - 1; y >= 0; y--) {
    for (let x = BOARD_SIZE - 1; x >= 0; x--) {
      if (board[y][x] !== 0) {
        return { x, y };
      }
    }
  }
  return null;
}
