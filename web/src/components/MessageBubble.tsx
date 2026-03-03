import { ChatMessage } from '../types';
import { CitationList } from './CitationList';

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`flex items-start gap-3 animate-fade-up ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {isUser ? (
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.08] border border-white/[0.1] shrink-0">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
      ) : (
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 shrink-0 shadow-[0_0_12px_rgba(232,82,42,0.3)]">
          <span className="text-white text-xs font-bold">F</span>
        </div>
      )}

      <div
        className={`max-w-[75%] flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
      >
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap
          ${
            isUser
              ? 'bg-gradient-to-br from-brand-500 to-brand-700 text-white rounded-tr-sm shadow-[0_4px_16px_rgba(232,82,42,0.2)]'
              : 'bg-white/[0.05] border border-white/[0.07] text-white/90 rounded-tl-sm'
          }`}
        >
          {message.content}
        </div>
        {!isUser && message.citations && (
          <CitationList citations={message.citations} />
        )}
      </div>
    </div>
  );
}
