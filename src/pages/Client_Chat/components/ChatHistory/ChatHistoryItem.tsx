interface ChatHistoryItemProps {
    chat: {
      id: string;
      title: string;
      highlighted: boolean;
    };
    isCurrent: boolean;
    onClick: () => void;
  }
  
  const ChatHistoryItem = ({ chat, isCurrent, onClick }: ChatHistoryItemProps) => {
    return (
      <div
        className={`p-2 rounded-lg cursor-pointer truncate ${
          isCurrent
            ? "bg-[linear-gradient(124deg,rgba(106,13,173,0.1)_0%,rgba(178,34,34,0.1)_100%)] text-[#B22222]"
            : "hover:bg-gray-100"
        }`}
        onClick={onClick}
      >
        {chat?.title}
      </div>
    );
  };
  
  export default ChatHistoryItem;