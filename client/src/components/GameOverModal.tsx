import type { GameResult } from '@shared/types';
import { formatResult } from '@shared/gameLogic';

interface GameOverModalProps {
  winner: GameResult;
  onRematch: () => void;
}

export function GameOverModal({ winner, onRematch }: GameOverModalProps) {
  if (!winner) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal">
        <h2>对局结束</h2>
        <p className="modal-result">{formatResult(winner)}</p>
        <button type="button" className="btn-primary" onClick={onRematch}>
          再来一局
        </button>
      </div>
    </div>
  );
}
