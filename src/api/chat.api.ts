import { apiClient } from './client';
import type { ChatRequest, ChatResponse } from '../types/chat.types';

export const chatApi = {
  sendMessage: (payload: ChatRequest): Promise<ChatResponse> =>
    apiClient.post<ChatResponse>('/chat', payload),
};
