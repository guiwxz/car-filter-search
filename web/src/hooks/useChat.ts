import { useState, useRef, useCallback } from 'react';
import { ChatMessage, ChatApiResponse } from '../types';

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Ref mantem o historico sempre atualizado, sem problema de stale closure
  const historyRef = useRef<ChatMessage[]>([]);

  const sendMessage = useCallback(
    async (content: string): Promise<boolean> => {
      const trimmed = content.trim();
      if (!trimmed || loading) return false;

      setError(null);
      setLoading(true);

      const userMessage: ChatMessage = { role: 'user', content: trimmed };

      // Atualiza a ref imediatamente (sincrono) antes de qualquer await
      historyRef.current = [...historyRef.current, userMessage];
      setMessages([...historyRef.current]);

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: historyRef.current.map(({ role, content }) => ({
              role,
              content,
            })),
          }),
        });

        const data: ChatApiResponse | { error: string } = await res.json();

        if (!res.ok || 'error' in data) {
          // Reverte a mensagem do usuario em caso de erro
          historyRef.current = historyRef.current.slice(0, -1);
          setMessages([...historyRef.current]);
          throw new Error('error' in data ? data.error : 'Erro desconhecido');
        }

        const assistantMessage: ChatMessage = {
          role: 'assistant',
          content: (data as ChatApiResponse).reply,
          citations: (data as ChatApiResponse).citations,
        };

        // Adiciona resposta do assistant ao historico
        historyRef.current = [...historyRef.current, assistantMessage];
        setMessages([...historyRef.current]);

        return true;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Erro ao enviar mensagem.',
        );
        return false;
      } finally {
        setLoading(false);
      }
    },
    [loading],
  );

  return { messages, loading, error, sendMessage };
}
