import { Message } from "../../../../types/types";
import LoadingDots from "../Loading/LoadingDots";

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble = ({ message }: MessageBubbleProps) => {
  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div
      className={`flex ${
        message?.sender === "user" ? "justify-end" : "justify-start"
      } mb-4`}
    >
      <div className="flex flex-col max-w-[80%]">
        <div
          className={`text-[#141B34] font-normal text-[12px] md:text-[16px] rounded-xl p-4 ${
            message?.sender === "user" ? "bg-[#3C29980A]" : "bg-[#FFFCFC]"
          } whitespace-normal break-words`}
          style={{ wordSpacing: "0.1em", lineHeight: "1.5" }}
        >
          {message.isWaiting ? (
            <div className="flex items-center">
              <LoadingDots />
            </div>
          ) : (
            <>
              {message.text}
              {message.isTyping && (
                <span className="ml-1 inline-block w-1 h-4 bg-[#3C2998] animate-pulse"></span>
              )}
            </>
          )}
        </div>

        <div
          className={`text-gray-400 text-xs mt-1 ${
            message?.sender === "user" ? "text-right" : "text-left"
          }`}
        >
          {message.timestamp && formatTime(message.timestamp)}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;