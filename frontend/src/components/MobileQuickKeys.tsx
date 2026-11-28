interface MobileQuickKeysProps {
  onInsert: (text: string, cursorBackOffset?: number) => void;
}

const QUICK_KEYS: Array<{ label: string; text: string; back?: number; title: string }> = [
  { label: 'Tab', text: '  ', title: 'Inserir indentação' },
  { label: ';', text: ';', title: 'Ponto e vírgula' },
  { label: '{ }', text: '{\n  \n}', back: 2, title: 'Bloco de chaves' },
  { label: '( )', text: '()', back: 1, title: 'Parênteses' },
  { label: '=', text: ' = ', title: 'Atribuição' },
  { label: '<', text: ' < ', title: 'Menor que' },
  { label: '>', text: ' > ', title: 'Maior que' },
  { label: '+', text: ' + ', title: 'Soma' },
  { label: '-', text: ' - ', title: 'Subtração' },
  { label: '*', text: ' * ', title: 'Multiplicação' },
  { label: '"', text: '""', back: 1, title: 'Aspas' },
];

export function MobileQuickKeys({ onInsert }: MobileQuickKeysProps) {
  return (
    <div
      role="toolbar"
      aria-label="Teclas rápidas MiniLang"
      className="flex items-center gap-1.5 px-2 py-1 bg-[var(--bg-panel)] border-t border-[var(--border-subtle)] overflow-x-auto no-scrollbar touch-scroll shrink-0 select-none"
    >
      {QUICK_KEYS.map((item) => (
        <button
          key={item.label}
          type="button"
          title={item.title}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onInsert(item.text, item.back ?? 0)}
          className="min-w-[44px] h-[44px] px-2.5 rounded-[var(--ui-radius)] bg-[var(--bg-surface)] active:bg-[var(--accent-soft)] border border-[var(--border-subtle)] text-[var(--text-main)] font-mono text-xs font-medium flex items-center justify-center shrink-0 transition"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
