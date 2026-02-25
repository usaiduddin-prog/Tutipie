import { apiClient } from './client';
import type {
  ConversationSummary,
  ConversationHistoryResponse,
} from '../types/chat.types';

export const conversationsApi = {
  /** Fetch the sidebar list — all conversations, newest first. */
  list: (): Promise<ConversationSummary[]> =>
    apiClient.get<ConversationSummary[]>('/conversations'),

  /** Fetch the full message history for a single conversation. */
  getHistory: (conversationId: string): Promise<ConversationHistoryResponse> =>
    apiClient.get<ConversationHistoryResponse>(
      `/conversations/${conversationId}`,
    ),
};
