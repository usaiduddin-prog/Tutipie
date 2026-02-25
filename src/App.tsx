import { useCallback, useEffect, useRef } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { ChatArea } from './components/layout/ChatArea';
import { useChat } from './hooks/useChat';
import { useConversations } from './hooks/useConversations';

export default function App() {
  const {
    conversations,
    activeConversationId,
    isLoadingHistory,
    startNewChat,
    selectConversation,
    refreshList,
  } = useConversations();

  const {
    messages,
    followUps,
    isLoading,
    sendMessage,
    loadHistory,
    clearChat,
  } = useChat();

  const isFirstMessageRef = useRef(true);
  const activeIdRef = useRef(activeConversationId);

  useEffect(() => {
    activeIdRef.current = activeConversationId;
  }, [activeConversationId]);

  const handleSendMessage = useCallback(
    async (question: string) => {
      const isFirst = isFirstMessageRef.current;
      isFirstMessageRef.current = false;

      await sendMessage(question, activeIdRef.current, isFirst);

      if (isFirst) {
        await refreshList();
      }
    },
    [sendMessage, refreshList],
  );

  const handleNewChat = useCallback(() => {
    const newId = startNewChat();
    activeIdRef.current = newId;
    isFirstMessageRef.current = true;
    clearChat();
  }, [startNewChat, clearChat]);

  const handleSelectConversation = useCallback(
    async (id: string) => {
      isFirstMessageRef.current = false;
      const history = await selectConversation(id);
      loadHistory(history);
    },
    [selectConversation, loadHistory],
  );

  return (
    <div className="app-shell">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
      />
      <ChatArea
        messages={messages}
        followUps={followUps}
        isLoading={isLoading}
        isLoadingHistory={isLoadingHistory}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}
