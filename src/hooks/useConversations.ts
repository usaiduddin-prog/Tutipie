import { useState, useEffect, useCallback } from 'react';
import { conversationsApi } from '../api/conversations.api';
import type { ConversationSummary, Message } from '../types/chat.types';

interface UseConversationsReturn {
  conversations: ConversationSummary[];
  activeConversationId: string;
  isLoadingHistory: boolean;
  startNewChat: () => string;
  selectConversation: (id: string) => Promise<Message[]>;
  refreshList: () => Promise<void>;
}

function generateConversationId(): string {
  // Use crypto.randomUUID when available (all modern browsers), fall back to timestamp
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `conv_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function useConversations(): UseConversationsReturn {
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string>(
    generateConversationId,
  );
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  const refreshList = useCallback(async () => {
    try {
      const list = await conversationsApi.list();
      setConversations(list);
    } catch {
      // Sidebar list failing shouldn't crash the app — fail silently
      console.error('Failed to refresh conversation list.');
    }
  }, []);

  // Load sidebar list on mount
  useEffect(() => {
    refreshList();
  }, [refreshList]);

  const startNewChat = useCallback((): string => {
    const newId = generateConversationId();
    setActiveConversationId(newId);
    return newId;
  }, []);

  const selectConversation = useCallback(
    async (id: string): Promise<Message[]> => {
      setActiveConversationId(id);
      setIsLoadingHistory(true);
      try {
        const history = await conversationsApi.getHistory(id);
        return history.messages;
      } catch {
        console.error(`Failed to load history for conversation ${id}`);
        return [];
      } finally {
        setIsLoadingHistory(false);
      }
    },
    [],
  );

  return {
    conversations,
    activeConversationId,
    isLoadingHistory,
    startNewChat,
    selectConversation,
    refreshList,
  };
}
