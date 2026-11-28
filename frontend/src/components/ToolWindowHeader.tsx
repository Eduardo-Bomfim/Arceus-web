import {
  Terminal as TerminalIcon,
  AlertCircle,
  GitCompare,
  Database,
  Binary,
  Network,
  PanelBottom,
  PanelRight,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import type { TabType } from '../hooks/useTabs';

interface ToolWindowHeaderProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  errorsCount: number;
  tokensCount?: number;
  panelPosition: 'bottom' | 'right';
  onTogglePanelPosition: () => void;
  isMaximized: boolean;
  onToggleMaximize: () => void;
  onClose: () => void;
  /** Em modo compacto mobile, oculta a aba Terminal (já no dock inferior) e controles de split desktop */
  compactAnalysisOnly?: boolean;
}

export function ToolWindowHeader({
  activeTab,
  onSelectTab,
  errorsCount,
  tokensCount,
  panelPosition,
  onTogglePanelPosition,
  isMaximized,
  onToggleMaximize,
  onClose,
  compactAnalysisOnly = false,
}: ToolWindowHeaderProps) {
  const allTabs: Array<{
    id: TabType;
    label: string;
    icon: React.ReactNode;
    badge?: number;
    isError?: boolean;
  }> = [
    {
      id: 'console',
      label: 'Terminal',
      icon: <TerminalIcon className="w-3.5 h-3.5 text-[var(--accent-primary)]" />,
    },
    {
      id: 'problems',
      label: 'Problemas',
      icon: <AlertCircle className="w-3.5 h-3.5 text-rose-400" />,
      badge: errorsCount > 0 ? errorsCount : undefined,
      isError: errorsCount > 0,
    },
    {
      id: 'ast',
      label: 'AST',
      icon: <GitCompare className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />,
    },
    {
      id: 'cfg',
      label: 'CFG',
      icon: <Network className="w-3.5 h-3.5 text-purple-400" />,
    },
    {
      id: 'symbols',
      label: 'Símbolos',
      icon: <Database className="w-3.5 h-3.5 text-amber-400" />,
    },
    {
      id: 'tokens',
      label: 'Tokens',
      icon: <Binary className="w-3.5 h-3.5 text-sky-400" />,
      badge: tokensCount && tokensCount > 0 ? tokensCount : undefined,
    },
  ];

  const tabs = compactAnalysisOnly
    ? allTabs.filter((tab) => tab.id !== 'console')
    : allTabs;

  return (
    <div
      style={{ minHeight: 'var(--ui-tab-h)' }}
      className="flex items-center justify-between bg-[var(--bg-panel)] border-b border-[var(--border-subtle)] px-2 select-none text-xs shrink-0 transition-colors gap-1"
    >
      {/* Abas roláveis com área de toque confortável */}
      <div className="flex items-center gap-1 flex-1 min-w-0 overflow-x-auto no-scrollbar touch-scroll py-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`touch-target-y flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--ui-radius)] transition text-xs font-medium shrink-0 ${
                isActive
                  ? 'bg-[var(--bg-surface)] text-[var(--text-main)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle-soft)]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                    tab.isError
                      ? 'bg-rose-500/20 text-rose-400 font-semibold'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Controles de layout do painel (ocultos no modo compacto/mobile) */}
      {!compactAnalysisOnly && (
        <div className="hidden md:flex items-center gap-0.5 text-[var(--text-muted)] pl-2 shrink-0">
          <button
            type="button"
            onClick={onTogglePanelPosition}
            aria-label="Alternar posição do painel"
            title={
              panelPosition === 'bottom'
                ? 'Mover painel para a lateral direita'
                : 'Mover painel para a parte inferior'
            }
            className="touch-target p-1.5 rounded-[var(--ui-radius)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition flex items-center justify-center"
          >
            {panelPosition === 'bottom' ? (
              <PanelRight className="w-3.5 h-3.5" />
            ) : (
              <PanelBottom className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleMaximize}
            aria-label={isMaximized ? 'Restaurar tamanho do painel' : 'Expandir painel'}
            title={isMaximized ? 'Restaurar tamanho' : 'Expandir painel'}
            className="touch-target p-1.5 rounded-[var(--ui-radius)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition flex items-center justify-center"
          >
            {isMaximized ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Recolher painel"
            title="Recolher painel (Alt+4)"
            className="touch-target p-1.5 rounded-[var(--ui-radius)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition flex items-center justify-center"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
