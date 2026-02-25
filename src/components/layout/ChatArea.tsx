import { useState, useCallback } from 'react';
import { MessageList } from '../chat/MessageList';
import { ChatInput } from '../chat/ChatInput';
import type { Message } from '../../types/chat.types';

interface ChatAreaProps {
  messages: Message[];
  followUps: string[];
  isLoading: boolean;
  isLoadingHistory: boolean;
  onSendMessage: (question: string) => void;
}

export function ChatArea({
  messages,
  followUps,
  isLoading,
  isLoadingHistory,
  onSendMessage,
}: ChatAreaProps) {
  // Tracks the value to prefill into the input when a follow-up chip is clicked
  const [prefillValue, setPrefillValue] = useState<string | undefined>(
    undefined,
  );

  const handleFollowUpSelect = useCallback((suggestion: string) => {
    setPrefillValue(suggestion);
    // Reset after a tick so the effect re-fires if same chip clicked twice
    setTimeout(() => setPrefillValue(undefined), 100);
  }, []);

  const isEmpty = messages.length === 0 && !isLoading && !isLoadingHistory;

  return (
    <main className="chat-area">
      {isEmpty ? (
        <WelcomeScreen />
      ) : isLoadingHistory ? (
        <div className="loading-history">
          <div className="loading-spinner" />
          <span>Loading conversation…</span>
        </div>
      ) : (
        <MessageList
          messages={messages}
          followUps={followUps}
          isLoading={isLoading}
          onFollowUpSelect={handleFollowUpSelect}
        />
      )}

      <ChatInput
        onSend={onSendMessage}
        isLoading={isLoading}
        prefillValue={prefillValue}
      />
    </main>
  );
}

function WelcomeScreen() {
  return (
    <div className="welcome-screen">
      <div className="welcome-screen__badge">Senior HR Expert</div>
      <h1 className="welcome-screen__title">
        Hi, I'm <em>Tutipie</em>
      </h1>
      <p className="welcome-screen__subtitle">
        Your dedicated HR expert at Daffodil Softwares.
        <br />
        Ask me anything about policies, benefits, leave, or onboarding.
      </p>
      <div className="welcome-screen__suggestions">
        {STARTER_QUESTIONS.map((q, i) => (
          <div key={i} className="starter-card">
            <span className="starter-card__icon">{q.icon}</span>
            <span className="starter-card__text">{q.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const STARTER_QUESTIONS = [
  { icon: '🏖️', text: 'How many annual leave days am I entitled to?' },
  { icon: '💰', text: 'What does the medical insurance cover?' },
  { icon: '🕐', text: 'What are the official working hours?' },
  { icon: '📋', text: 'How do I apply for remote work?' },
];
