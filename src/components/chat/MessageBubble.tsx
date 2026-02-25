import type { Message } from '../../types/chat.types';

interface MessageBubbleProps {
  message: Message;
  animationDelay?: number;
}

export function MessageBubble({
  message,
  animationDelay = 0,
}: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`message-row ${isUser ? 'message-row--user' : 'message-row--assistant'}`}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      {!isUser && <div className="message-avatar">T</div>}

      <div
        className={`message-bubble ${isUser ? 'bubble--user' : 'bubble--assistant'}`}
      >
        {message.content}
      </div>

      {isUser && <div className="message-avatar message-avatar--user">U</div>}
    </div>
  );
}
