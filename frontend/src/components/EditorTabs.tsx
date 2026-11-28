import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Plus, X, Copy, Check, Sparkles, Download, Keyboard } from 'lucide-react';
import type { EditorFile } from '../hooks/useFiles';
import { Breadcrumbs } from './Breadcrumbs';
import { useTheme } from '../context/ThemeContext';

interface EditorTabsProps {
  files: EditorFile[];
  activeFileId: string;
  onSelectFile: (id: string) => void;
  onCreateFile: () => void;
  onCloseFile: (id: string) => void;
  onRenameFile: (id: string, newName: string) => void;
  onCopyCode?: () => void;
  onFormatCode?: () => void;
  onDownloadFile?: () => void;
  cursorLine?: number;
  onNavigateToLine?: (line: number) => void;
  showQuickKeysToggle?: boolean;
  isQuickKeysOpen?: boolean;
  onToggleQuickKeys?: () => void;
}

export function EditorTabs({
  files,
  activeFileId,
  onSelectFile,
  onCreateFile,
  onCloseFile,
  onRenameFile,
  onCopyCode,
  onFormatCode,
  onDownloadFile,
  cursorLine = 1,
  onNavigateToLine,
  showQuickKeysToggle = false,
  isQuickKeysOpen = false,
  onToggleQuickKeys,
}: EditorTabsProps) {
  const { settings } = useTheme();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [copied, setCopied] = useState(false);
  const [formatted, setFormatted] = useState(false);

  const activeFile = files.find((f) => f.id === activeFileId) || files[0];

  const handleStartRename = (file: EditorFile) => {
    setEditingId(file.id);
    setEditName(file.name);
  };

  const handleFinishRename = (id: string) => {
    if (editName.trim()) {
      onRenameFile(id, editName.trim());
    }
    setEditingId(null);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, id: string) => {
    if (e.key === 'Enter') {
      handleFinishRename(id);
    } else if (e.key === 'Escape') {
      setEditingId(null);
    }
  };

  const handleCopy = () => {
    if (onCopyCode) {
      onCopyCode();
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleFormat = () => {
    if (onFormatCode) {
      onFormatCode();
      setFormatted(true);
      setTimeout(() => setFormatted(false), 1500);
    }
  };

  return (
    <div className="flex flex-col select-none shrink-0 bg-[var(--bg-panel)] transition-colors max-w-full">
      {/* Barra de Abas Responsiva */}
      <div
        style={{ minHeight: 'var(--ui-tab-h)' }}
        className="flex items-center justify-between px-1.5 sm:px-2 border-b border-[var(--border-subtle)] gap-1"
      >
        <div className="flex items-center gap-1 flex-1 min-w-0 overflow-x-auto no-scrollbar touch-scroll py-1">
          {files.map((file) => {
            const isActive = file.id === activeFileId;
            const isEditing = file.id === editingId;

            return (
              <div
                key={file.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectFile(file.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectFile(file.id);
                  }
                }}
                onDoubleClick={() => handleStartRename(file)}
                className={`touch-target-y group flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 cursor-pointer text-xs transition select-none shrink-0 rounded-[var(--ui-radius)] ${
                  isActive
                    ? 'bg-[var(--bg-surface)] text-[var(--text-main)] font-medium shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle-soft)]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    isActive ? 'bg-[var(--accent-primary)]' : 'bg-transparent'
                  }`}
                />

                {isEditing ? (
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onBlur={() => handleFinishRename(file.id)}
                    onKeyDown={(e) => handleKeyDown(e, file.id)}
                    className="bg-[var(--bg-app)] text-[var(--text-main)] px-1.5 py-0.5 rounded text-sm sm:text-xs outline-none border border-[var(--accent-primary)] w-28 font-mono"
                    autoFocus
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : (
                  <span className="truncate max-w-[130px] sm:max-w-[160px] font-mono text-[11.5px]">
                    {file.name}
                  </span>
                )}

                {files.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCloseFile(file.id);
                    }}
                    aria-label={`Fechar aba ${file.name}`}
                    title="Fechar aba"
                    className={`touch-target flex items-center justify-center p-0.5 -mr-1.5 lg:mr-0 rounded hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition ${
                      isActive ? 'opacity-80 hover:opacity-100' : 'opacity-70 lg:opacity-0 lg:group-hover:opacity-100'
                    }`}
                  >
                    <X className="w-3.5 h-3.5 lg:w-3 lg:h-3" />
                  </button>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={onCreateFile}
            aria-label="Novo arquivo"
            title="Novo arquivo (.ml)"
            className="touch-target lg:w-6 lg:h-6 ml-0.5 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition flex items-center justify-center shrink-0"
          >
            <Plus className="w-4 h-4 lg:w-3.5 lg:h-3.5" />
          </button>
        </div>

        {/* Ações sutis do editor à direita */}
        <div className="flex items-center gap-0.5 pl-1 shrink-0 text-[var(--text-muted)]">
          {showQuickKeysToggle && onToggleQuickKeys && (
            <button
              type="button"
              onClick={onToggleQuickKeys}
              aria-label="Teclas rápidas MiniLang"
              aria-pressed={isQuickKeysOpen}
              title="Mostrar/ocultar barra rápida de símbolos MiniLang"
              className={`touch-target flex items-center justify-center p-1.5 rounded-[var(--ui-radius)] transition ${
                isQuickKeysOpen
                  ? 'text-[var(--accent-primary)] bg-[var(--accent-soft)]'
                  : 'hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)]'
              }`}
            >
              <Keyboard className="w-4 h-4" />
            </button>
          )}

          {onFormatCode && (
            <button
              type="button"
              onClick={handleFormat}
              aria-label="Formatar código"
              title="Formatar código (Shift+Alt+F)"
              className="touch-target flex items-center justify-center gap-1.5 px-2 py-1 rounded-[var(--ui-radius)] text-[11px] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)] transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span className="hidden sm:inline">
                {formatted ? 'Formatado' : 'Formatar'}
              </span>
            </button>
          )}

          {onCopyCode && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copiar código"
              title="Copiar código"
              className="touch-target flex items-center justify-center p-1.5 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)] transition"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          )}

          {onDownloadFile && (
            <button
              type="button"
              onClick={onDownloadFile}
              aria-label="Baixar arquivo"
              title="Baixar arquivo (.ml)"
              className="hidden sm:flex touch-target items-center justify-center p-1.5 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)] transition"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Breadcrumbs opcionais (desativados por padrão para menor poluição visual) */}
      {settings.showBreadcrumbs && (
        <Breadcrumbs
          fileName={activeFile?.name || 'programa.ml'}
          sourceCode={activeFile?.content || ''}
          cursorLine={cursorLine}
          onNavigateToLine={onNavigateToLine}
        />
      )}
    </div>
  );
}
