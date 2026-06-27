import { useCallback, useState } from 'react';
import { createInitialGameState, placeStone } from '@shared/gameLogic';
import type { GameState } from '@shared/types';

export function useLocalGame() {
  const [state, setState] = useState<GameState>(createInitialGameState);

  const playMove = useCallback((x: number, y: number) => {
    setState((prev) => {
      const result = placeStone(prev, x, y);
      return result.ok ? result.state : prev;
    });
  }, []);

  const reset = useCallback(() => {
    setState(createInitialGameState());
  }, []);

  return { state, playMove, reset };
}
