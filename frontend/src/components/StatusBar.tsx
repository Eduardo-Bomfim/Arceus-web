import { CheckCircle2, AlertCircle, Palette, Terminal, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useViewport } from '../hooks/useViewport';

interface StatusBarProps {
  cursorLine: number;
  cursorCol: number;
  lineCount: number;
  errorsCount: number;
  isPanelOpen: boolean;
  onTogglePanel: () => void;
  onOpenProblems: () => void;
}

export function StatusBar({
  cursorLine,
  cursorCol,
  lineCount,
  errorsCount,
  isPanelOpen,
  onTogglePanel,
  onOpenProblems,
}: StatusBarProps) {
  const { themeConfig, settings, openSettings } = useTheme();
  const { isDesktop } = useViewport();

  if (!settings.showStatusBar) return null;

  const problemsContent =
    errorsCount === 0 ? (
      <>
        <CheckCircle2 className="w-3 h-3 text-[var(--accent-secondary)]" />
        <span className="hidden sm:inline">Nenhum problema</span>
      </>
    ) : (
      <>
        <AlertCircle className="w-3 h-3" />
        <span>
          {errorsCount} {errorsCount === 1 ? 'problema' : 'problemas'}
        </span>
      </>
    );

  return (
    <footer className="hidden md:flex h-6 px-3 pb-safe bg-[var(--bg-app)] text-[11px] text-[var(--text-muted)] items-center justify-between select-none z-20 shrink-0 transition-colors">
      {/* Esquerda: Diagnósticos + Toggle do Painel + Status --opt */}
      <div className="flex items-center gap-3">
        {isDesktop ? (
          <button
            type="button"
            onClick={onOpenProblems}
            className={`flex items-center gap-1.5 transition hover:opacity-90 ${
              errorsCount === 0
                ? 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                : 'text-rose-400 font-medium'
            }`}
            title="Abrir aba de Problemas (Alt+6)"
          >
            {problemsContent}
          </button>
        ) : (
          <span
            className={`flex items-center gap-1.5 ${
              errorsCount === 0 ? 'text-[var(--text-muted)]' : 'text-rose-400 font-medium'
            }`}
          >
            {problemsContent}
          </span>
        )}

        {isDesktop && (
          <button
            type="button"
            onClick={onTogglePanel}
            className={`flex items-center gap-1 px-1.5 py-0.2 rounded transition ${
              isPanelOpen
                ? 'text-[var(--text-main)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
            title="Alternar Terminal e Painel (Alt+4)"
          >
            <Terminal className="w-3 h-3" />
            <span className="hidden sm:inline">Terminal</span>
          </button>
        )}

        {settings.optimize &&
          (isDesktop ? (
            <button
              type="button"
              onClick={() => openSettings('compiler')}
              title="Otimizador Constant Folding (--opt) ativo — Clique para configurar"
              className="flex items-center gap-1 text-amber-400/90 hover:text-amber-300 transition"
            >
              <Zap className="w-3 h-3" />
              <span className="font-mono text-[10.5px]">--opt</span>
            </button>
          ) : (
            <span className="flex items-center gap-1 text-amber-400/90">
              <Zap className="w-3 h-3" />
              <span className="font-mono text-[10.5px]">--opt</span>
            </span>
          ))}
      </div>

      {/* Direita: Cursor Real + Indentação Real + Tema */}
      <div className="flex items-center gap-3">
        <span className="font-mono text-[var(--text-main)]">
          Ln {cursorLine}, Col {cursorCol}
        </span>

        {isDesktop ? (
          <button
            type="button"
            onClick={() => openSettings('editor')}
            title="Configurar tamanho de indentação e fonte"
            className="hover:text-[var(--text-main)] transition"
          >
            {settings.tabSize} espaços
          </button>
        ) : (
          <span>{settings.tabSize} espaços</span>
        )}

        <span className="hidden md:inline">{lineCount} linhas</span>

        {isDesktop ? (
          <button
            type="button"
            onClick={() => openSettings('appearance')}
            className="flex items-center gap-1.5 hover:text-[var(--text-main)] transition"
            title="Alterar tema ou aparência (Ctrl+,)"
          >
            <Palette className="w-3 h-3 text-[var(--accent-primary)]" />
            <span>{themeConfig.name}</span>
          </button>
        ) : (
          <span className="flex items-center gap-1.5">
            <Palette className="w-3 h-3 text-[var(--accent-primary)]" />
            <span>{themeConfig.name}</span>
          </span>
        )}
      </div>
    </footer>
  );
}
