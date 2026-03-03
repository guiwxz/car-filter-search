interface CitationListProps {
  citations: string[];
}

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return url;
  }
}

export function CitationList({ citations }: CitationListProps) {
  if (!citations || citations.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 mt-2.5">
      {citations.map((url, i) => (
        <a
          key={i}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium
            bg-brand-500/10 border border-brand-500/20 text-brand-400
            hover:bg-brand-500/20 hover:border-brand-500/40 transition-all duration-150"
        >
          <svg width="9" height="9" viewBox="0 0 12 12" fill="currentColor">
            <path d="M3.5 3a.5.5 0 0 0-.5.5v5a.5.5 0 0 0 .5.5h5a.5.5 0 0 0 .5-.5V6.5a.5.5 0 0 1 1 0V8.5A1.5 1.5 0 0 1 8.5 10h-5A1.5 1.5 0 0 1 2 8.5v-5A1.5 1.5 0 0 1 3.5 2H5.5a.5.5 0 0 1 0 1H3.5z" />
            <path d="M6.5 1a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0V2.207L7.354 5.854a.5.5 0 1 1-.708-.708L9.793 1.5H7a.5.5 0 0 1-.5-.5z" />
          </svg>
          [{i + 1}] {getDomain(url)}
        </a>
      ))}
    </div>
  );
}
