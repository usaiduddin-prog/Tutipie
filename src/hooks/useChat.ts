import { useState, useCallback } from 'react';
import { chatApi } from '../api/chat.api';
import type { Message } from '../types/chat.types';

interface UseChatReturn {
  messages: Message[];
  followUps: string[];
  isLoading: boolean;
  error: string | null;
  sendMessage: (
    question: string,
    conversationId: string,
    isFirstMessage: boolean,
  ) => Promise<void>;
  loadHistory: (messages: Message[]) => void;
  clearChat: () => void;
}

export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [followUps, setFollowUps] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (
      question: string,
      conversationId: string,
      isFirstMessage: boolean,
    ) => {
      if (!question.trim() || isLoading) return;

      const userMessage: Message = { role: 'user', content: question };
      setMessages((prev) => [...prev, userMessage]);
      setFollowUps([]);
      setIsLoading(true);
      setError(null);

      try {
        const response = await chatApi.sendMessage({
          conversation_id: conversationId,
          question,
          // Pass first question as title so backend can label the conversation
          ...(isFirstMessage && { title: question.slice(0, 60) }),
        });

        const assistantMessage: Message = {
          role: 'assistant',
          content: response.answer,
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setFollowUps(response.follow_up ?? []);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Something went wrong. Please try again.';
        setError(message);
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: 'I encountered an error. Please try again.',
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading],
  );

  const loadHistory = useCallback((incomingMessages: Message[]) => {
    setMessages(incomingMessages);
    setFollowUps([]);
    setError(null);
  }, []);

  const clearChat = useCallback(() => {
    setMessages([]);
    setFollowUps([]);
    setError(null);
  }, []);

  return {
    messages,
    followUps,
    isLoading,
    error,
    sendMessage,
    loadHistory,
    clearChat,
  };
}
