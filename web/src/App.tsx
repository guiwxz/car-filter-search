import { useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { MessageBubble } from './components/MessageBubble';
import { TypingIndicator } from './components/TypingIndicator';
import { ChatInput } from './components/ChatInput';
import { EmptyState } from './components/EmptyState';
import { ErrorBanner } from './components/ErrorBanner';
import { useChat } from './hooks/useChat';
import { useRecentSearches } from './hooks/useRecentSearches';

export default function App() {
  const { messages, loading, error, sendMessage } = useChat();
  const { recentSearches, addSearch } = useRecentSearches();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (content: string) => {
    addSearch(content);
    await sendMessage(content);
  };

  return (
    <div className="flex flex-col h-screen bg-surface-950">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 15% 50%, rgba(232,82,42,0.05) 0%, transparent 55%),
            radial-gradient(ellipse at 85% 20%, rgba(180,40,10,0.03) 0%, transparent 45%)
          `,
        }}
      />
      <div className="relative z-10 flex flex-col h-full max-w-6xl w-full mx-auto">
        <Header messageCount={messages.length} />

        <div className="flex-1 overflow-y-auto px-4 py-5">
          {messages.length === 0 ? (
            <EmptyState
              recentSearches={recentSearches}
              onSelectSearch={handleSend}
            />
          ) : (
            <div className="flex flex-col gap-5">
              {messages.map((msg, i) => (
                <MessageBubble key={i} message={msg} />
              ))}
              {loading && <TypingIndicator />}
              {error && <ErrorBanner message={error} />}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        <ChatInput onSend={handleSend} disabled={loading} />
      </div>
    </div>
  );
}
