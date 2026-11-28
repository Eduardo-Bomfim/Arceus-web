import React, { useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  Plus,
  Trash2,
  Edit2,
  ChevronDown,
  ChevronRight,
  FolderOpen,
  X,
  Download,
  BookOpen,
  MoreHorizontal,
} from 'lucide-react';
import type { EditorFile } from '../hooks/useFiles';
import { EXAMPLES } from '../examples';
import { downloadFile } from '../utils/file-utils';

interface ProjectSidebarProps {
  files: EditorFile[];
  activeFileId: string;
  onSelectFile: (id: string) => void;
  onCreateFile: (customName?: string) => void;
  onCloseFile: (id: string) => void;
  onRenameFile: (id: string, newName: string) => void;
  onSelectExample: (code: string, title?: string) => void;
  onOpenFile: () => void;
  onCollapse: () => void;
  /** Em telas < lg atua como drawer sobreposto para preservar o espaço do editor */
  isDrawer?: boolean;
  drawerSide?: 'left' | 'right';
}

export function ProjectSidebar({
  files,
  activeFileId,
  onSelectFile,
  onCreateFile,
  onCloseFile,
  onRenameFile,
  onSelectExample,
  onOpenFile,
  onCollapse,
  isDrawer = false,
  drawerSide = 'left',
}: ProjectSidebarProps) {
  const [examplesOpen, setExamplesOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [expandedActionId, setExpandedActionId] = useState<string | null>(null);

  const handleStartRename = (file: EditorFile, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(file.id);
    setEditName(file.name);
    setExpandedActionId(null);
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

  const sidebarContent = (
    <aside
      aria-label="Explorador de Arquivos"
      onClick={(e) => e.stopPropagation()}
      className={
        isDrawer
          ? `w-[min(86vw,320px)] h-full bg-[var(--bg-panel)] border-[var(--border-color)] flex flex-col select-none text-xs text-[var(--text-main)] overflow-hidden shadow-2xl pt-safe pb-safe ${
              drawerSide === 'right'
                ? 'border-l animate-[drawerSlideRight_0.16s_ease-out]'
                : 'border-r animate-[drawerSlideLeft_0.16s_ease-out]'
            }`
          : 'w-56 xl:w-60 h-full bg-[var(--bg-panel)] border border-[var(--border-subtle)] rounded-[var(--ui-radius-lg)] flex flex-col select-none shrink-0 text-xs text-[var(--text-main)] overflow-hidden transition-colors'
      }
    >
      {/* Header limpo do Explorador */}
      <div className="min-h-[44px] lg:min-h-[36px] px-3 flex items-center justify-between border-b border-[var(--border-faint)] shrink-0">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Explorador
        </span>

        <div className="flex items-center gap-0.5 text-[var(--text-muted)]">
          <button
            type="button"
            onClick={() => onCreateFile()}
            aria-label="Novo arquivo MiniLang"
            title="Novo arquivo MiniLang"
            className="touch-target flex items-center justify-center p-1.5 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)] transition"
          >
            <Plus className="w-4 h-4 lg:w-3.5 lg:h-3.5" />
          </button>
          <button
            type="button"
            onClick={onOpenFile}
            aria-label="Abrir arquivo local"
            title="Abrir arquivo local (Ctrl+O)"
            className="touch-target flex items-center justify-center p-1.5 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)] transition"
          >
            <FolderOpen className="w-4 h-4 lg:w-3.5 lg:h-3.5" />
          </button>
          <button
            type="button"
            onClick={onCollapse}
            aria-label="Fechar Explorador"
            title="Recolher Explorador (Alt+1)"
            className="touch-target flex items-center justify-center p-1.5 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)] transition"
          >
            <X className="w-4 h-4 lg:w-3.5 lg:h-3.5" />
          </button>
        </div>
      </div>

      {/* Lista limpa de arquivos do workspace */}
      <div className="flex-1 overflow-y-auto touch-scroll p-2 space-y-3">
        <div className="space-y-1">
          <div className="px-2 py-1 flex items-center justify-between text-[10.5px] font-medium text-[var(--text-muted)]">
            <span>Arquivos do Projeto</span>
            <span className="font-mono opacity-75">{files.length}</span>
          </div>

          {files.map((file) => {
            const isActive = file.id === activeFileId;
            const isEditing = file.id === editingId;
            const isActionOpen = expandedActionId === file.id;
            const linesCount = file.content.split('\n').length;

            return (
              <div key={file.id} className="space-y-1">
                <div
                  onClick={() => onSelectFile(file.id)}
                  className={`touch-target-y flex items-center justify-between py-1.5 px-2.5 rounded-[var(--ui-radius)] cursor-pointer transition group ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--text-main)] font-medium'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle-soft)]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 transition ${
                        isActive ? 'bg-[var(--accent-primary)]' : 'bg-[var(--text-faint)]'
                      }`}
                    />

                    {isEditing ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        onBlur={() => handleFinishRename(file.id)}
                        onKeyDown={(e) => handleKeyDown(e, file.id)}
                        autoFocus
                        onClick={(e) => e.stopPropagation()}
                        className="bg-[var(--bg-surface)] text-[var(--text-main)] px-2 py-1 rounded border border-[var(--accent-primary)] text-sm lg:text-xs w-full font-mono outline-none"
                      />
                    ) : (
                      <span
                        className="truncate text-xs font-mono"
                        title={`${file.name} (Duplo clique para renomear)`}
                        onDoubleClick={(e) => handleStartRename(file, e)}
                      >
                        {file.name}
                      </span>
                    )}
                  </div>

                  {!isEditing && (
                    <div className="flex items-center shrink-0 ml-1">
                      {/* Desktop: contagem em repouso + ações rápidas no hover */}
                      <span className="hidden lg:inline text-[10px] font-mono text-[var(--text-faint)] group-hover:hidden">
                        {linesCount}L
                      </span>

                      <div className="hidden lg:group-hover:flex items-center gap-0.5">
                        <button
                          type="button"
                          onClick={(e) => handleStartRename(file, e)}
                          aria-label={`Renomear ${file.name}`}
                          title="Renomear"
                          className="p-1 rounded hover:bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            downloadFile(file.name, file.content);
                          }}
                          aria-label={`Baixar ${file.name}`}
                          title="Baixar arquivo"
                          className="p-1 rounded hover:bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        >
                          <Download className="w-3 h-3" />
                        </button>
                        {files.length > 1 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onCloseFile(file.id);
                            }}
                            aria-label={`Excluir ${file.name}`}
                            title="Excluir arquivo"
                            className="p-1 rounded hover:bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-rose-400"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      {/* Mobile/Tablet: botão acessível de 44x44 sem depender de hover */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedActionId((prev) => (prev === file.id ? null : file.id));
                        }}
                        aria-label={`Ações para ${file.name}`}
                        aria-expanded={isActionOpen}
                        className="touch-target flex lg:hidden items-center justify-center rounded-[var(--ui-radius)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-surface)]"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Ações expandidas para dispositivos de toque (< lg) */}
                {isActionOpen && !isEditing && (
                  <div className="flex lg:hidden items-center gap-1.5 px-2 pb-1">
                    <button
                      type="button"
                      onClick={(e) => handleStartRename(file, e)}
                      className="touch-target-y flex-1 flex items-center justify-center gap-1.5 px-2 rounded-[var(--ui-radius)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[11px] text-[var(--text-main)]"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Renomear</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadFile(file.name, file.content);
                        setExpandedActionId(null);
                      }}
                      className="touch-target-y flex-1 flex items-center justify-center gap-1.5 px-2 rounded-[var(--ui-radius)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[11px] text-[var(--text-main)]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Baixar</span>
                    </button>
                    {files.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onCloseFile(file.id);
                          setExpandedActionId(null);
                        }}
                        aria-label={`Excluir ${file.name}`}
                        className="touch-target flex items-center justify-center px-2.5 rounded-[var(--ui-radius)] bg-rose-500/10 border border-rose-500/25 text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Seção colapsável discreta de Exemplos Rápidos */}
        <div className="pt-2 border-t border-[var(--border-faint)]">
          <button
            type="button"
            onClick={() => setExamplesOpen((prev) => !prev)}
            className="touch-target-y w-full flex items-center justify-between py-1 px-2 rounded-[var(--ui-radius)] hover:bg-[var(--bg-subtle-soft)] text-[10.5px] font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition"
          >
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 opacity-80" />
              <span>Exemplos Rápidos</span>
            </span>
            {examplesOpen ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>

          {examplesOpen && (
            <div className="mt-1 space-y-1">
              {EXAMPLES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => onSelectExample(ex.code, ex.title)}
                  title={ex.description}
                  className="touch-target-y w-full flex items-center justify-between py-1.5 px-2.5 rounded-[var(--ui-radius)] text-left text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle-soft)] transition"
                >
                  <span className="truncate text-[11.5px]">{ex.title}</span>
                  <span className="text-[9.5px] opacity-65 shrink-0 ml-1.5">
                    {ex.category}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </aside>
  );

  if (!isDrawer) {
    return sidebarContent;
  }

  return (
    <div
      className={`fixed inset-0 z-40 flex bg-black/55 backdrop-blur-[1px] ${
        drawerSide === 'right' ? 'justify-end' : 'justify-start'
      }`}
      onClick={onCollapse}
    >
      {sidebarContent}
    </div>
  );
}
