import { Message } from "../../../../types/types";
import MessageBubble from "../ChatMessages/MessageBubble";
// import LoadingDots from "../Loading/LoadingDots";
import LoadingSpinner from "../Loading/LoadingSpinner";

interface MessagesListProps {
  messages: Message[];
  hasMoreMessages: boolean;
  isLoading: boolean;
  onLoadMore: () => void;
  messagesEndRef: React.RefObject<HTMLDivElement>;
}

const MessagesList = ({
  messages,
  hasMoreMessages,
  isLoading,
  onLoadMore,
  messagesEndRef,
}: MessagesListProps) => {
  return (
    <div className="flex-1 overflow-y-auto py-4">
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <>
          {hasMoreMessages && (
            <div className="text-center my-2">
              <button
                onClick={onLoadMore}
                className="text-[#3C2998] text-sm hover:underline"
                disabled={isLoading}
              >
                {isLoading ? "Loading..." : "Load earlier messages"}
              </button>
            </div>
          )}

          {messages.length === 0 ? (
            <div className="text-center text-gray-500 my-8">
              No messages yet. Start the conversation!
            </div>
          ) : (
            messages.map((msg, idx) => (
              <MessageBubble key={idx} message={msg} />
            ))
          )}
          <div ref={messagesEndRef} />
        </>
      )}
    </div>
  );
};

export default MessagesList;