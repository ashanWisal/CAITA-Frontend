import { PlusIcon } from "@svg";
import { ChatGroup } from "../../../../types/types";
import ChatHistoryItem from "../ChatHistory/ChatHistoryItem";
import LoadingSpinner from "../Loading/LoadingSpinner";

interface ChatHistoryProps {
  chats: ChatGroup[];
  currentChat: string | null;
  isLoading: boolean;
  onNewChat: () => void;
  onSelectChat: (chatId: string) => void;
}

const ChatHistory = ({
  chats,
  currentChat,
  isLoading,
  onNewChat,
  onSelectChat,
}: ChatHistoryProps) => {
  return (
    <div className="w-full lg:w-[20%] bg-white p-4 border-r border-l border-[#F1F1F4] overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Chats</h2>
        <button
          onClick={onNewChat}
          className="p-2 text-[#3C2998] hover:bg-[rgba(60,41,152,0.1)] rounded-full transition-colors"
          title="New Chat"
        >
          <PlusIcon />
        </button>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : chats.length === 0 ? (
        <div className="text-center text-gray-500 my-8">
          No chats yet. Start a new conversation!
        </div>
      ) : (
        chats.map((group, idx) => (
          <div key={idx} className="mb-4">
            <h3 className="text-[14px] text-[#111827] font-medium mb-3">
              {group?.date}
            </h3>
            {group?.messages?.map((chat, i) => (
              <ChatHistoryItem
                key={i}
                chat={chat}
                isCurrent={chat.id === currentChat}
                onClick={() => onSelectChat(chat.id)}
              />
            ))}
          </div>
        ))
      )}
    </div>
  );
};

export default ChatHistory;