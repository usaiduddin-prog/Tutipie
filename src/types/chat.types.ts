export type Role = 'user' | 'assistant';

export interface Message {
  role: Role;
  content: string;
}

export interface ChatRequest {
  conversation_id: string;
  question: string;
  title?: string;
}

export interface ChatResponse {
  conversation_id: string;
  answer: string;
  follow_up: string[];
}

export interface ConversationSummary {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface ConversationHistoryResponse {
  conversation_id: string;
  messages: Message[];
}
