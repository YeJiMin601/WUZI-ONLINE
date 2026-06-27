import {
  BOARD_SIZE,
  type Board,
  type Cell,
  type GameResult,
  type GameState,
  type PlayerColor,
  type WinningLine,
  COLOR_TO_CELL,
  oppositeColor,
} from './types';

export function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => 0 as Cell),
  );
}

export function createInitialGameState(): GameState {
  return {
    board: createEmptyBoard(),
    currentTurn: 'black',
    status: 'playing',
    winner: null,
    winningLine: null,
    moveCount: 0,
  };
}

const DIRECTIONS: Array<[number, number]> = [
  [1, 0],
  [0, 1],
  [1, 1],
  [1, -1],
];

export function checkWin(
  board: Board,
  x: number,
  y: number,
  color: Cell,
): WinningLine | null {
  if (color === 0) return null;

  for (const [dx, dy] of DIRECTIONS) {
    const cells: Array<{ x: number; y: number }> = [{ x, y }];

    for (const sign of [-1, 1] as const) {
      let cx = x + dx * sign;
      let cy = y + dy * sign;
      while (
        cx >= 0 &&
        cx < BOARD_SIZE &&
        cy >= 0 &&
        cy < BOARD_SIZE &&
        board[cy][cx] === color
      ) {
        cells.push({ x: cx, y: cy });
        cx += dx * sign;
        cy += dy * sign;
      }
    }

    if (cells.length >= 5) {
      return { cells };
    }
  }

  return null;
}

export function isBoardFull(board: Board): boolean {
  return board.every((row) => row.every((cell) => cell !== 0));
}

export interface PlaceStoneResult {
  ok: true;
  state: GameState;
}

export interface PlaceStoneError {
  ok: false;
  reason: 'finished' | 'occupied' | 'out_of_bounds';
}

export function placeStone(
  state: GameState,
  x: number,
  y: number,
): PlaceStoneResult | PlaceStoneError {
  if (state.status === 'finished') {
    return { ok: false, reason: 'finished' };
  }

  if (x < 0 || x >= BOARD_SIZE || y < 0 || y >= BOARD_SIZE) {
    return { ok: false, reason: 'out_of_bounds' };
  }

  if (state.board[y][x] !== 0) {
    return { ok: false, reason: 'occupied' };
  }

  const cell = COLOR_TO_CELL[state.currentTurn];
  const board = state.board.map((row) => [...row]) as Board;
  board[y][x] = cell;

  const winningLine = checkWin(board, x, y, cell);
  const moveCount = state.moveCount + 1;

  if (winningLine) {
    return {
      ok: true,
      state: {
        ...state,
        board,
        status: 'finished',
        winner: state.currentTurn,
        winningLine,
        moveCount,
      },
    };
  }

  if (isBoardFull(board)) {
    return {
      ok: true,
      state: {
        ...state,
        board,
        status: 'finished',
        winner: 'draw',
        winningLine: null,
        moveCount,
      },
    };
  }

  return {
    ok: true,
    state: {
      ...state,
      board,
      currentTurn: oppositeColor(state.currentTurn),
      moveCount,
    },
  };
}

export function formatResult(winner: GameResult): string {
  if (winner === 'black') return '黑方获胜';
  if (winner === 'white') return '白方获胜';
  if (winner === 'draw') return '平局';
  return '';
}
