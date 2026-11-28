import { Code2, Terminal as TerminalIcon, SearchCode, Play, Square } from 'lucide-react';
import type { RunnerStatus } from '../types';

export type MobilePane = 'editor' | 'terminal' | 'analysis';

interface MobileBottomNavProps {
  activePane: MobilePane;
  onSelectPane: (pane: MobilePane) => void;
  errorsCount: number;
  status: RunnerStatus;
  onRun: () => void;
  onAbort: () => void;
  compact?: boolean;
}

export function MobileBottomNav({
  activePane,
  onSelectPane,
  errorsCount,
  status,
  onRun,
  onAbort,
  compact = false,
}: MobileBottomNavProps) {
  const isRunning =
    status === 'RUNNING' || status === 'WAITING_INPUT' || status === 'CONNECTING';

  return (
    <nav
      aria-label="Navegação principal mobile"
      className={`bg-[var(--bg-panel)] border-t border-[var(--border-subtle)] px-2 pb-safe flex items-center gap-1.5 shrink-0 select-none z-30 transition-colors ${
        compact ? 'py-1' : 'py-1.5'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelectPane('editor')}
        aria-current={activePane === 'editor' ? 'page' : undefined}
        className={`flex-1 min-w-[44px] min-h-[44px] px-2 rounded-[var(--ui-radius)] flex flex-col items-center justify-center gap-0.5 text-[10.5px] transition ${
          activePane === 'editor'
            ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
            : 'text-[var(--text-muted)] hover:text-[var(--text-main)] active:bg-[var(--bg-subtle-soft)]'
        }`}
      >
        <Code2 className="w-4 h-4 shrink-0" />
        <span className="truncate">Código</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectPane('terminal')}
        aria-current={activePane === 'terminal' ? 'page' : undefined}
        className={`relative flex-1 min-w-[44px] min-h-[44px] px-2 rounded-[var(--ui-radius)] flex flex-col items-center justify-center gap-0.5 text-[10.5px] transition ${
          activePane === 'terminal'
            ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
            : 'text-[var(--text-muted)] hover:text-[var(--text-main)] active:bg-[var(--bg-subtle-soft)]'
        }`}
      >
        <div className="relative">
          <TerminalIcon className="w-4 h-4 shrink-0" />
          {isRunning && (
            <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
          )}
        </div>
        <span className="truncate">Terminal</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectPane('analysis')}
        aria-current={activePane === 'analysis' ? 'page' : undefined}
        className={`relative flex-1 min-w-[44px] min-h-[44px] px-2 rounded-[var(--ui-radius)] flex flex-col items-center justify-center gap-0.5 text-[10.5px] transition ${
          activePane === 'analysis'
            ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
            : 'text-[var(--text-muted)] hover:text-[var(--text-main)] active:bg-[var(--bg-subtle-soft)]'
        }`}
      >
        <div className="relative">
          <SearchCode className="w-4 h-4 shrink-0" />
          {errorsCount > 0 && (
            <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9.5px] font-bold flex items-center justify-center">
              {errorsCount > 9 ? '9+' : errorsCount}
            </span>
          )}
        </div>
        <span className="truncate">Análise</span>
      </button>

      {!isRunning ? (
        <button
          type="button"
          onClick={onRun}
          aria-label="Executar programa MiniLang"
          className="flex-1 min-w-[44px] min-h-[44px] px-2.5 rounded-[var(--ui-radius)] bg-[var(--accent-secondary-soft)] hover:bg-[var(--accent-secondary-hover)] active:scale-[0.98] text-[var(--accent-secondary)] border border-[var(--accent-secondary-border)] flex flex-col items-center justify-center gap-0.5 text-[10.5px] font-semibold transition"
        >
          <Play className="w-4 h-4 fill-current shrink-0" />
          <span className="truncate">Executar</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onAbort}
          aria-label="Parar execução"
          className="flex-1 min-w-[44px] min-h-[44px] px-2.5 rounded-[var(--ui-radius)] bg-rose-500/15 hover:bg-rose-500/25 active:scale-[0.98] text-rose-400 border border-rose-500/30 flex flex-col items-center justify-center gap-0.5 text-[10.5px] font-semibold transition animate-pulse"
        >
          <Square className="w-4 h-4 fill-current shrink-0" />
          <span className="truncate">Parar</span>
        </button>
      )}
    </nav>
  );
}
