import { ArrowUpicon, FileupLoadIcon } from "@svg";

interface ChatInputProps {
  message: string;
  disabled: boolean;
  onChange: (value: string) => void;
  onSend: () => void;
  onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

const ChatInput = ({
  message,
  disabled,
  onChange,
  onSend,
  onKeyPress,
}: ChatInputProps) => {
  return (
    <>
      <div className="p-3 flex items-center mt-4 mb-2">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Message..."
            className="w-full p-2 pl-12 pr-12 rounded-full h-[64px] shadow-lg focus:outline-none"
            value={message}
            onChange={(e) => onChange(e.target.value)}
            onKeyPress={onKeyPress}
            disabled={disabled}
          />
          <label className="absolute left-4 top-1/2 transform -translate-y-1/2 cursor-pointer">
            <FileupLoadIcon />
            <input type="file" className="hidden" />
          </label>
          <span
            className={`absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer ${
              !message.trim() ? "opacity-50" : ""
            }`}
            onClick={onSend}
          >
            <ArrowUpicon />
          </span>
        </div>
      </div>

      <p className="text-center text-[14px] text-[#475569] my-2 pb-4">
        Bot can make mistakes{" "}
        <a href="#" className="text-[#3C2998]">
          Terms & Conditions
        </a>
        .
      </p>
    </>
  );
};

export default ChatInput;