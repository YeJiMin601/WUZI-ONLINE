import { BOARD_SIZE } from '@shared/types';

const GAPS = BOARD_SIZE - 1;

export function intersectionPercent(x: number, y: number): {
  left: string;
  top: string;
} {
  return {
    left: `${(x / GAPS) * 100}%`,
    top: `${(y / GAPS) * 100}%`,
  };
}

/** Stone diameter as a fraction of one grid step (board inner width / 14). */
export const STONE_SIZE_RATIO = 0.9;

/** Board inner padding as % of outer width — half stone radius at edges. */
export const BOARD_EDGE_PADDING_PERCENT = (100 / GAPS / 2) * STONE_SIZE_RATIO;

/** Standard 15×15 star points (optional markers). */
export const STAR_POINTS: Array<{ x: number; y: number }> = [
  { x: 3, y: 3 },
  { x: 11, y: 3 },
  { x: 7, y: 7 },
  { x: 3, y: 11 },
  { x: 11, y: 11 },
];
