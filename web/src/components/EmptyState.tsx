import { RecentSearch } from '../types';
import { RecentSearches } from './RecentSearches';

interface EmptyStateProps {
  recentSearches: RecentSearch[];
  onSelectSearch: (query: string) => void;
}

const topics = [
  { icon: '🔩', label: 'Filtro de óleo', desc: 'Por veículo ou código' },
  { icon: '💨', label: 'Filtro de ar', desc: 'Motor e cabine' },
  {
    icon: '⛽',
    label: 'Filtro de combustível',
    desc: 'Gasolina, diesel, flex',
  },
  { icon: '🔄', label: 'Conversões', desc: 'Mann, Mahle, Fram, Wix…' },
];

export function EmptyState({
  recentSearches,
  onSelectSearch,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col justify-center h-full py-8 animate-fade-in">
      <div className="flex flex-col items-center text-center mb-10">
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-500/10 border border-brand-500/20 mb-4">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(232,82,42,0.8)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
          </svg>
        </div>
        <h2 className="text-[17px] font-semibold text-white/80 leading-snug">
          Especialista em filtros automotivos
        </h2>
        <p className="text-[13px] text-white/35 mt-1.5 max-w-xs leading-relaxed">
          Aplicações, conversões e equivalências com dados atualizados da web
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-8">
        {topics.map((t) => (
          <div
            key={t.label}
            className="flex items-start gap-2.5 px-3.5 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
          >
            <span className="text-base leading-none mt-0.5">{t.icon}</span>
            <div>
              <p className="text-[12px] font-semibold text-white/70">
                {t.label}
              </p>
              <p className="text-[11px] text-white/30 mt-0.5">{t.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <RecentSearches searches={recentSearches} onSelect={onSelectSearch} />
    </div>
  );
}
