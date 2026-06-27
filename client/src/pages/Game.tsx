import './Game.css';
import { Board } from '../components/Board';
import { GameOverModal } from '../components/GameOverModal';
import { StatusBar } from '../components/StatusBar';
import { useLocalGame } from '../hooks/useLocalGame';

export function Game() {
  const { state, playMove, reset } = useLocalGame();
  const isPlaying = state.status === 'playing';

  return (
    <div className="game-page">
      <StatusBar state={state} onReset={reset} />

      <main className="game-main">
        <p className="hint">
          {isPlaying
            ? '两名玩家在同一设备上轮流点击棋盘落子，黑棋先行。'
            : '本局已结束，点击「再来一局」或「重新开始」继续。'}
        </p>

        <Board
          board={state.board}
          winningLine={state.winningLine}
          disabled={!isPlaying}
          onCellClick={playMove}
        />
      </main>

      {!isPlaying && state.winner && (
        <GameOverModal winner={state.winner} onRematch={reset} />
      )}
    </div>
  );
}
