import type { GameState } from '@shared/types';

interface StatusBarProps {
  state: GameState;
  onReset: () => void;
}

const TURN_LABEL = {
  black: '黑方',
  white: '白方',
} as const;

export function StatusBar({ state, onReset }: StatusBarProps) {
  const isPlaying = state.status === 'playing';

  return (
    <header className="status-bar">
      <div className="status-left">
        <span className="phase-tag">Phase 1.1 · 交叉点落子</span>
        <h1>五子棋</h1>
      </div>

      <div className="status-center">
        {isPlaying ? (
          <div className={`turn-indicator turn-${state.currentTurn}`}>
            <span className="turn-stone" />
            <span>{TURN_LABEL[state.currentTurn]}回合</span>
          </div>
        ) : (
          <span className="game-finished-label">对局已结束</span>
        )}
        <span className="move-count">已下 {state.moveCount} 手</span>
      </div>

      <div className="status-right">
        <button type="button" className="btn-secondary" onClick={onReset}>
          重新开始
        </button>
      </div>
    </header>
  );
}
