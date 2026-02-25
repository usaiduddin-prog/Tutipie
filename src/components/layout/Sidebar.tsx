import { NewChatButton } from '../sidebar/NewChatButton';
import { ConversationItem } from '../sidebar/ConversationItem';
import type { ConversationSummary } from '../../types/chat.types';

interface SidebarProps {
  conversations: ConversationSummary[];
  activeConversationId: string;
  onNewChat: () => void;
  onSelectConversation: (id: string) => void;
}

export function Sidebar({
  conversations,
  activeConversationId,
  onNewChat,
  onSelectConversation,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      {/* Branding */}
      <div className="sidebar__brand">
        <div className="brand-mark">
          <span className="brand-mark__letter">T</span>
        </div>
        <div className="brand-text">
          <span className="brand-text__name">Tutipie</span>
          <span className="brand-text__role">Senior HR Expert</span>
        </div>
      </div>

      <div className="sidebar__divider" />

      <NewChatButton onClick={onNewChat} />

      {/* Conversation list */}
      <nav className="sidebar__nav">
        {conversations.length > 0 && (
          <p className="sidebar__nav-label">Recent</p>
        )}
        <div className="sidebar__conversation-list">
          {conversations.map((conv) => (
            <ConversationItem
              key={conv.id}
              conversation={conv}
              isActive={conv.id === activeConversationId}
              onClick={() => onSelectConversation(conv.id)}
            />
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="sidebar__footer">
        <span className="sidebar__footer-text">Daffodil Softwares</span>
      </div>
    </aside>
  );
}
