import { useState, useRef, KeyboardEvent } from 'react';

interface ChatInputProps {
  onSend: (value: string) => void;
  disabled: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('');
  const ref = useRef<HTMLTextAreaElement>(null);
  const canSend = value.trim().length > 0 && !disabled;

  const handleSend = () => {
    if (!canSend) return;
    onSend(value.trim());
    setValue('');
    if (ref.current) ref.current.style.height = 'auto';
  };

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = () => {
    if (!ref.current) return;
    ref.current.style.height = 'auto';
    ref.current.style.height = `${Math.min(ref.current.scrollHeight, 140)}px`;
  };

  return (
    <div className="shrink-0 px-4 py-3 border-t border-white/[0.06]">
      <div
        className={`flex items-end gap-3 px-4 py-3 rounded-xl border transition-all duration-200
        ${
          disabled
            ? 'bg-white/[0.02] border-white/[0.05]'
            : 'bg-white/[0.05] border-white/[0.1] focus-within:border-brand-500/50 focus-within:bg-white/[0.06]'
        }`}
      >
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKey}
          onInput={handleInput}
          placeholder="Ex: Filtro de óleo para Gol 1.0 2019, equivalência Mann W712..."
          rows={1}
          disabled={disabled}
          className="flex-1 bg-transparent text-[14px] text-white/90 placeholder-white/25
            resize-none outline-none leading-relaxed max-h-[140px] overflow-y-auto disabled:opacity-50"
        />
        <button
          onClick={handleSend}
          disabled={!canSend}
          className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 transition-all duration-200
            ${
              canSend
                ? 'bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_0_12px_rgba(232,82,42,0.3)] hover:shadow-[0_0_18px_rgba(232,82,42,0.45)] hover:scale-105'
                : 'bg-white/[0.06] text-white/20 cursor-not-allowed'
            }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        </button>
      </div>
      <p className="text-center text-[10px] text-white/20 mt-2 tracking-wide">
        Enter para enviar · Shift+Enter para nova linha
      </p>
    </div>
  );
}
