export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  citations?: string[];
}

export interface ChatApiRequest {
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
}

export interface ChatApiResponse {
  reply: string;
  citations: string[];
}

export interface RecentSearch {
  id: string;
  query: string;
  timestamp: number;
}
