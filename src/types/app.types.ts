export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatRequestBody {
  messages: ChatMessage[];
}

export interface ChatResponseBody {
  reply: string;
  citations: string[];
}

export interface ErrorResponseBody {
  error: string;
}
