export const BOARD_SIZE = 15;

/** 0 = empty, 1 = black, 2 = white */
export type Cell = 0 | 1 | 2;

export type Board = Cell[][];

export type PlayerColor = 'black' | 'white';

export type GameStatus = 'playing' | 'finished';

export type GameResult = PlayerColor | 'draw' | null;

export interface WinningLine {
  cells: Array<{ x: number; y: number }>;
}

export interface GameState {
  board: Board;
  currentTurn: PlayerColor;
  status: GameStatus;
  winner: GameResult;
  winningLine: WinningLine | null;
  moveCount: number;
}

export const COLOR_TO_CELL: Record<PlayerColor, Cell> = {
  black: 1,
  white: 2,
};

export const CELL_TO_COLOR: Record<1 | 2, PlayerColor> = {
  1: 'black',
  2: 'white',
};

export function oppositeColor(color: PlayerColor): PlayerColor {
  return color === 'black' ? 'white' : 'black';
}
