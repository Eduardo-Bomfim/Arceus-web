import { useState, useRef, useEffect } from 'react';
import {
  Play,
  Square,
  SearchCode,
  ChevronDown,
  Activity,
  Share2,
  Search,
  Settings,
  BookOpen,
  Check,
  PanelLeft,
  PanelRight,
  MoreVertical,
  Sparkles,
  Download,
  Zap,
} from 'lucide-react';
import type { HealthStatus, RunnerStatus } from '../types';
import { EXAMPLES } from '../examples';
import { useTheme } from '../context/ThemeContext';

interface TopbarProps {
  status: RunnerStatus;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onRun: () => void;
  onAbort: () => void;
  onAnalyze: () => void;
  onSelectExample: (code: string, title?: string) => void;
  onShare?: () => void;
  onFormatCode?: () => void;
  onDownloadFile?: () => void;
  onToggleOptimize?: () => void;
  optimize?: boolean;
  onOpenCommandPalette?: () => void;
  health: HealthStatus;
  isAnalyzing: boolean;
}

// Emblema geométrico minimalista Arceus que respeita a cor de destaque do tema ativo
function ArceusEmblem() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="w-5 h-5 shrink-0 text-[var(--accent-primary)]"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="8.5"
        stroke="currentColor"
        strokeWidth="1.75"
        opacity="0.9"
      />
      <path
        d="M12 2.5V6.5M12 17.5V21.5M2.5 12H6.5M17.5 12H21.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function Topbar({
  status,
  sidebarOpen,
  onToggleSidebar,
  onRun,
  onAbort,
  onAnalyze,
  onSelectExample,
  onShare,
  onFormatCode,
  onDownloadFile,
  onToggleOptimize,
  optimize = false,
  onOpenCommandPalette,
  health,
  isAnalyzing,
}: TopbarProps) {
  const [examplesOpen, setExamplesOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const examplesRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  const { themeConfig, settings, openSettings } = useTheme();

  const isRunning =
    status === 'RUNNING' || status === 'WAITING_INPUT' || status === 'CONNECTING';

  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      const target = event.target as Node;
      if (examplesRef.current && !examplesRef.current.contains(target)) {
        setExamplesOpen(false);
      }
      if (moreMenuRef.current && !moreMenuRef.current.contains(target)) {
        setMoreMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const handleShareClick = () => {
    if (onShare) {
      onShare();
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  const healthTooltip =
    health.state === 'online'
      ? `Compilador Online • Python ${health.python ?? '3.13'}`
      : health.state === 'sleeping'
      ? `Despertando servidor (${health.progress ?? 0}%)...`
      : health.state === 'checking'
      ? 'Verificando conexão...'
      : 'Servidor offline';

  return (
    <header
      style={{ minHeight: 'var(--ui-header-h)' }}
      className="px-2 sm:px-3 pt-safe bg-[var(--bg-header)] flex items-center justify-between gap-1.5 sm:gap-3 select-none text-xs text-[var(--text-main)] z-30 shrink-0 transition-colors max-w-full"
    >
      {/* 1. Esquerda: Toggle Explorador + Identidade Arceus + Exemplos */}
      <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? 'Recolher Explorador' : 'Abrir Explorador'}
          title={sidebarOpen ? 'Recolher Explorador (Alt+1)' : 'Abrir Explorador (Alt+1)'}
          className={`touch-target flex items-center justify-center p-1.5 rounded-[var(--ui-radius)] transition shrink-0 ${
            sidebarOpen
              ? 'text-[var(--text-main)] bg-[var(--bg-subtle-soft)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)]'
          }`}
        >
          {settings.sidebarPosition === 'right' ? (
            <PanelRight className="w-4 h-4" />
          ) : (
            <PanelLeft className="w-4 h-4" />
          )}
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 px-1 select-none min-w-0">
          <ArceusEmblem />
          <span className="font-semibold text-[13px] tracking-tight text-[var(--text-main)] hidden min-[370px]:inline truncate">
            Arceus
          </span>
        </div>

        {/* Seletor de Exemplos */}
        <div className="relative" ref={examplesRef}>
          <button
            type="button"
            onClick={() => {
              setMoreMenuOpen(false);
              setExamplesOpen((prev) => !prev);
            }}
            aria-label="Biblioteca de Exemplos MiniLang"
            aria-expanded={examplesOpen}
            title="Carregar exemplos de código MiniLang"
            className="touch-target flex items-center justify-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-[var(--ui-radius)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition text-xs font-medium shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" />
            <span className="hidden lg:inline">Exemplos</span>
            <ChevronDown className="w-3 h-3 opacity-70 shrink-0" />
          </button>

          {examplesOpen && (
            <div className="fixed inset-x-2 top-[calc(max(var(--ui-header-h),44px)+env(safe-area-inset-top,0px)+4px)] sm:inset-x-auto sm:top-auto sm:absolute sm:left-0 sm:mt-1.5 sm:w-80 rounded-[var(--ui-radius-lg)] bg-[var(--bg-panel)] border border-[var(--border-color)] shadow-2xl py-1.5 z-50">
              <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Biblioteca de Exemplos MiniLang
              </div>
              <div className="max-h-[65dvh] sm:max-h-80 overflow-y-auto touch-scroll px-1 space-y-0.5">
                {EXAMPLES.map((ex) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => {
                      onSelectExample(ex.code, ex.title);
                      setExamplesOpen(false);
                    }}
                    className="touch-target-y w-full text-left px-3 py-2 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle)] transition flex flex-col justify-center group"
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span className="text-xs font-medium text-[var(--text-main)] group-hover:text-[var(--accent-primary)] transition truncate">
                        {ex.title}
                      </span>
                      <span className="text-[10px] text-[var(--text-muted)] bg-[var(--bg-surface)] px-1.5 py-0.5 rounded shrink-0">
                        {ex.category}
                      </span>
                    </div>
                    <span className="text-[11px] text-[var(--text-muted)] truncate mt-0.5 w-full">
                      {ex.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 2. Centro: Barra de Busca (pill em telas >= sm; ícone no mobile) */}
      <div className="flex-1 flex justify-end sm:justify-center max-w-md sm:px-2 min-w-0">
        {onOpenCommandPalette && (
          <>
            <button
              type="button"
              onClick={onOpenCommandPalette}
              title="Paleta de Comandos (Ctrl+K)"
              className="touch-target-y hidden sm:flex w-full max-w-[260px] lg:max-w-[300px] lg:h-8 px-3 rounded-[var(--ui-radius)] bg-[var(--bg-surface-soft)] hover:bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition items-center justify-between gap-2 text-xs min-w-0"
            >
              <span className="flex items-center gap-2 truncate min-w-0">
                <Search className="w-3.5 h-3.5 shrink-0 opacity-70" />
                <span className="truncate text-[11.5px]">Buscar comandos, arquivos...</span>
              </span>
              <kbd className="hidden lg:inline text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-subtle-soft)] text-[var(--text-muted)] font-mono shrink-0">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Paleta de Comandos"
              title="Paleta de Comandos (Ctrl+K)"
              className="touch-target flex sm:hidden items-center justify-center p-1.5 rounded-[var(--ui-radius)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition shrink-0"
            >
              <Search className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* 3. Direita: Executar/Parar (desktop/tablet) + Ações Essenciais + Configurações + Status */}
      <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
        {/* Em < md (mobile), o CTA principal Executar/Parar fica na zona do polegar na barra inferior */}
        {!isRunning ? (
          <button
            type="button"
            onClick={onRun}
            title="Executar programa atual no terminal (F9)"
            className="touch-target-y hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--ui-radius)] bg-[var(--accent-secondary-soft)] hover:bg-[var(--accent-secondary-hover)] text-[var(--accent-secondary)] border border-[var(--accent-secondary-border)] transition font-semibold text-xs active:scale-[0.98]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Executar</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onAbort}
            title="Interromper execução (Esc)"
            className="touch-target-y hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--ui-radius)] bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 border border-rose-500/30 transition font-semibold text-xs active:scale-[0.98] animate-pulse"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>Parar</span>
          </button>
        )}

        <button
          type="button"
          onClick={onAnalyze}
          disabled={isRunning || isAnalyzing}
          aria-label="Executar análise estática"
          title="Executar análise estática (AST, Símbolos & Diagnósticos)"
          className="hidden sm:flex touch-target items-center justify-center p-1.5 rounded-[var(--ui-radius)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition disabled:opacity-40"
        >
          <SearchCode className="w-4 h-4" />
        </button>

        {onShare && (
          <button
            type="button"
            onClick={handleShareClick}
            aria-label="Compartilhar código via link"
            title="Compartilhar código via link"
            className="hidden sm:flex touch-target items-center justify-center p-1.5 rounded-[var(--ui-radius)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition"
          >
            {copiedShare ? (
              <Check className="w-4 h-4 text-[var(--accent-secondary)]" />
            ) : (
              <Share2 className="w-4 h-4" />
            )}
          </button>
        )}

        {/* Menu compacto de ações extras em telas muito estreitas (< 640px) */}
        <div className="relative sm:hidden" ref={moreMenuRef}>
          <button
            type="button"
            onClick={() => {
              setExamplesOpen(false);
              setMoreMenuOpen((prev) => !prev);
            }}
            aria-label="Mais ações"
            aria-expanded={moreMenuOpen}
            title="Mais ações"
            className="touch-target flex items-center justify-center p-1.5 rounded-[var(--ui-radius)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {moreMenuOpen && (
            <div className="fixed right-2 left-2 min-[420px]:left-auto min-[420px]:w-60 top-[calc(max(var(--ui-header-h),44px)+env(safe-area-inset-top,0px)+4px)] rounded-[var(--ui-radius-lg)] bg-[var(--bg-panel)] border border-[var(--border-color)] shadow-2xl p-1.5 z-50 space-y-0.5">
              <button
                type="button"
                onClick={() => {
                  onAnalyze();
                  setMoreMenuOpen(false);
                }}
                disabled={isRunning || isAnalyzing}
                className="touch-target-y w-full flex items-center gap-2.5 px-3 py-2 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle)] text-left text-xs text-[var(--text-main)] disabled:opacity-40"
              >
                <SearchCode className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                <span>Analisar código</span>
              </button>

              {onFormatCode && (
                <button
                  type="button"
                  onClick={() => {
                    onFormatCode();
                    setMoreMenuOpen(false);
                  }}
                  className="touch-target-y w-full flex items-center gap-2.5 px-3 py-2 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle)] text-left text-xs text-[var(--text-main)]"
                >
                  <Sparkles className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                  <span>Formatar código</span>
                </button>
              )}

              {onToggleOptimize && (
                <button
                  type="button"
                  onClick={() => {
                    onToggleOptimize();
                    setMoreMenuOpen(false);
                  }}
                  className="touch-target-y w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle)] text-left text-xs text-[var(--text-main)]"
                >
                  <span className="flex items-center gap-2.5">
                    <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Constant Folding</span>
                  </span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                      optimize
                        ? 'bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                    }`}
                  >
                    {optimize ? 'ON' : 'OFF'}
                  </span>
                </button>
              )}

              {onDownloadFile && (
                <button
                  type="button"
                  onClick={() => {
                    onDownloadFile();
                    setMoreMenuOpen(false);
                  }}
                  className="touch-target-y w-full flex items-center gap-2.5 px-3 py-2 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle)] text-left text-xs text-[var(--text-main)]"
                >
                  <Download className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  <span>Baixar arquivo (.ml)</span>
                </button>
              )}

              {onShare && (
                <button
                  type="button"
                  onClick={() => {
                    handleShareClick();
                    setMoreMenuOpen(false);
                  }}
                  className="touch-target-y w-full flex items-center gap-2.5 px-3 py-2 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle)] text-left text-xs text-[var(--text-main)]"
                >
                  <Share2 className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                  <span>Compartilhar link</span>
                </button>
              )}

              <div className="mt-1 pt-1.5 border-t border-[var(--border-faint)] px-3 py-1.5 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>Servidor compilador</span>
                <span className="flex items-center gap-1.5 font-medium text-[var(--text-main)]">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      health.state === 'online'
                        ? 'bg-[var(--accent-secondary)]'
                        : health.state === 'sleeping'
                        ? 'bg-amber-400 animate-pulse'
                        : health.state === 'checking'
                        ? 'bg-[var(--text-muted)] animate-pulse'
                        : 'bg-rose-400'
                    }`}
                  />
                  {health.state === 'online'
                    ? 'Online'
                    : health.state === 'sleeping'
                    ? `${health.progress ?? 0}%`
                    : health.state === 'checking'
                    ? 'Conectando'
                    : 'Offline'}
                </span>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => openSettings('appearance')}
          aria-label="Configurações e Aparência"
          title={`Configurações e Aparência (Ctrl+,) — ${themeConfig.name}`}
          className="touch-target flex items-center justify-center p-1.5 rounded-[var(--ui-radius)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* Indicador Sutil da API Backend */}
        <div className="hidden min-[380px]:flex pl-0.5 sm:pl-1 items-center" title={healthTooltip}>
          {health.state === 'online' && (
            <div className="flex items-center gap-1.5 px-1.5 sm:px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-secondary)]" />
              <span className="hidden lg:inline">Online</span>
            </div>
          )}

          {health.state === 'sleeping' && (
            <div className="flex items-center gap-1.5 px-1.5 sm:px-2 py-0.5 rounded-[var(--ui-radius)] bg-amber-500/10 text-amber-400 text-[11px]">
              <Activity className="w-3 h-3 animate-spin" />
              <span className="hidden lg:inline">{health.progress ?? 0}%</span>
            </div>
          )}

          {health.state === 'checking' && (
            <div className="flex items-center gap-1.5 px-1.5 sm:px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
              <span className="w-2 h-2 rounded-full bg-[var(--text-muted)] animate-pulse" />
            </div>
          )}

          {health.state === 'offline' && (
            <div className="flex items-center gap-1.5 px-1.5 sm:px-2 py-0.5 rounded-[var(--ui-radius)] bg-rose-500/10 text-rose-400 text-[11px]">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span className="hidden lg:inline">Offline</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
