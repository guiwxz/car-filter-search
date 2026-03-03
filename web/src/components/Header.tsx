interface HeaderProps {
  messageCount: number;
}

export function Header({ messageCount }: HeaderProps) {
  return (
    <header className="flex items-center gap-3 px-6 py-4 border-b border-white/[0.06] shrink-0">
      <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 shadow-[0_0_18px_rgba(232,82,42,0.35)] shrink-0">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
        </svg>
      </div>

      <div>
        <h1 className="text-[15px] font-bold tracking-tight text-white leading-none">
          Filtro<span className="text-brand-500">Expert</span>
        </h1>
        <p className="text-[10px] text-white/30 font-medium tracking-widest uppercase mt-0.5">
          Consulta Técnica · Perplexity AI
        </p>
      </div>

      <div className="ml-auto flex items-center gap-3">
        {messageCount > 0 && (
          <span className="text-[11px] text-white/30">
            {Math.ceil(messageCount / 2)} consulta
            {Math.ceil(messageCount / 2) !== 1 ? 's' : ''}
          </span>
        )}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/[0.08] bg-white/[0.03]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] text-white/40 tracking-wider uppercase">
            Online
          </span>
        </div>
      </div>
    </header>
  );
}
