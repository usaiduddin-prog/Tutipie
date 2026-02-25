import { useEffect, useRef } from 'react';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { FollowUpChips } from './FollowUpChips';
import type { Message } from '../../types/chat.types';

interface MessageListProps {
  messages: Message[];
  followUps: string[];
  isLoading: boolean;
  onFollowUpSelect: (suggestion: string) => void;
}

export function MessageList({
  messages,
  followUps,
  isLoading,
  onFollowUpSelect,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="message-list">
      {messages.map((message, index) => (
        <MessageBubble
          key={index}
          message={message}
          animationDelay={0} // Already in view — no stagger needed for history
        />
      ))}

      {isLoading && <TypingIndicator />}

      {!isLoading && (
        <FollowUpChips suggestions={followUps} onSelect={onFollowUpSelect} />
      )}

      <div ref={bottomRef} />
    </div>
  );
}
