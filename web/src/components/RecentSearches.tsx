import { RecentSearch } from '../types';

interface RecentSearchesProps {
  searches: RecentSearch[];
  onSelect: (query: string) => void;
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  const days = Math.floor(diff / 86_400_000);
  if (mins < 1) return 'agora';
  if (mins < 60) return `${mins}min atrás`;
  if (hours < 24) return `${hours}h atrás`;
  return `${days}d atrás`;
}

export function RecentSearches({ searches, onSelect }: RecentSearchesProps) {
  if (searches.length === 0) return null;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-2 mb-3">
        <svg
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span className="text-[11px] font-semibold tracking-widest uppercase text-white/30">
          Últimas pesquisas
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        {searches.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.query)}
            className="group flex items-center justify-between px-3.5 py-2.5 rounded-lg text-left
              bg-white/[0.03] border border-white/[0.06] border-l-2 border-l-brand-500/30
              hover:bg-white/[0.06] hover:border-l-brand-500 hover:border-white/[0.1]
              transition-all duration-150"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(232,82,42,0.5)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 group-hover:stroke-brand-400 transition-colors"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <span className="text-[13px] text-white/55 group-hover:text-white/80 truncate transition-colors">
                {s.query}
              </span>
            </div>
            <span className="text-[10px] text-white/25 shrink-0 ml-3">
              {timeAgo(s.timestamp)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
