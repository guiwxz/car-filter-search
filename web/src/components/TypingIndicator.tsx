export function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 animate-fade-up">
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 shrink-0 shadow-[0_0_12px_rgba(232,82,42,0.3)]">
        <span className="text-white text-xs font-bold">F</span>
      </div>
      <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-tl-sm bg-white/[0.05] border border-white/[0.07]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full bg-brand-500 animate-pulse-dot"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
}
