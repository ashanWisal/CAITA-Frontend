import { Header } from "@components/Header";
import { useState, useEffect, useRef } from "react";
import ChatApi from "@api/chatApi";
import { useSelector } from "react-redux";

// Define types for our application
interface Chat {
  _id: string;
  name: string;
  description?: string;
  lastActivityAt: string;
  createdAt: string;
  messageCount: number;
  clientId?: string;
}

interface Message {
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  isTyping?: boolean; // For creating typing effect
  fullText?: string; // Stores complete text while typing animation is in progress
  isWaiting?: boolean; // For the wave effect while waiting for response
}

interface ChatGroup {
  date: string;
  messages: {
    id: string;
    title: string;
    highlighted: boolean;
  }[];
}

interface UserState {
  user_store?: {
    user_info?: {
      tokens?: {
        access?: {
          token?: string;
        };
      };
    };
  };
}

// SVG Icons
const FileupLoadIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11 14.9861C11 15.5384 11.4477 15.9861 12 15.9861C12.5523 15.9861 13 15.5384 13 14.9861V7.82831L16.2428 11.0711C16.6333 11.4616 17.2665 11.4616 17.657 11.0711C18.0475 10.6806 18.0475 10.0474 17.657 9.65692L12.7071 4.70703C12.3166 4.31651 11.6834 4.31651 11.2929 4.70703L6.34315 9.65692C5.95263 10.0474 5.95263 10.6806 6.34315 11.0711C6.73368 11.4616 7.36684 11.4616 7.75736 11.0711L11 7.82831V14.9861Z"
      fill="#3C2998"
    />
    <path
      d="M4 14H6V18H18V14H20V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V14Z"
      fill="#3C2998"
    />
  </svg>
);

const ArrowUpIcon = () => (
  <svg
    width="20"
    height="21"
    viewBox="0 0 20 21"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="10" cy="10.5" r="10" fill="#3C2998" />
    <path
      d="M10.4697 7.03033C10.1768 6.73744 9.82322 6.73744 9.53033 7.03033L6.75736 9.8033C6.46447 10.0962 6.46447 10.4498 6.75736 10.7427C7.05025 11.0356 7.40381 11.0356 7.6967 10.7427L9.28925 9.15015V14.3574C9.28925 14.6698 9.54196 14.9225 9.85437 14.9225C10.1668 14.9225 10.4195 14.6698 10.4195 14.3574V9.15015L12.0121 10.7427C12.305 11.0356 12.6585 11.0356 12.9514 10.7427C13.2443 10.4498 13.2443 10.0962 12.9514 9.8033L10.4697 7.03033Z"
      fill="white"
    />
  </svg>
);

const LockIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 14.5C11.4477 14.5 11 14.9477 11 15.5C11 16.0523 11.4477 16.5 12 16.5C12.5523 16.5 13 16.0523 13 15.5C13 14.9477 12.5523 14.5 12 14.5Z"
      fill="#3C2998"
    />
    <path
      d="M7 10.5V8.5C7 5.73858 9.23858 3.5 12 3.5C14.7614 3.5 17 5.73858 17 8.5V10.5C18.1046 10.5 19 11.3954 19 12.5V19.5C19 20.6046 18.1046 21.5 17 21.5H7C5.89543 21.5 5 20.6046 5 19.5V12.5C5 11.3954 5.89543 10.5 7 10.5ZM15 10.5V8.5C15 6.84315 13.6569 5.5 12 5.5C10.3431 5.5 9 6.84315 9 8.5V10.5H15ZM7 12.5V19.5H17V12.5H7Z"
      fill="#3C2998"
    />
  </svg>
);

const PlusIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 4C11.4477 4 11 4.44772 11 5V11H5C4.44772 11 4 11.4477 4 12C4 12.5523 4.44772 13 5 13H11V19C11 19.5523 11.4477 20 12 20C12.5523 20 13 19.5523 13 19V13H19C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11H13V5C13 4.44772 12.5523 4 12 4Z"
      fill="#3C2998"
    />
  </svg>
);

const EditIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15.232 5.232L18.768 8.768M16.732 3.732L10.5 9.964V13.5H14.036L20.268 7.268M16.732 3.732L18.768 5.768L16.732 3.732Z"
      stroke="#3C2998"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3.5 19.5H20.5"
      stroke="#3C2998"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LoadingSpinner = () => (
  <div className="flex justify-center my-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3C2998]"></div>
  </div>
);

const ChatUI = () => {
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [chats, setChats] = useState<Chat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageLoading, setMessageLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [showEditNameInput, setShowEditNameInput] = useState<boolean>(false);
  const [newChatName, setNewChatName] = useState<string>("");
  const [messageCount, setMessageCount] = useState<number>(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatApi = new ChatApi();
  const user = useSelector((state: UserState) => state.user_store?.user_info);

  // Typing effect - increased speed (5ms instead of 15ms)
  useEffect(() => {
    // Find messages that need typing animation
    const typingMessage = messages.find((msg) => msg.isTyping && msg.fullText);

    if (
      typingMessage &&
      typingMessage.text.length < typingMessage.fullText!.length
    ) {
      // Continue the typing animation
      const timer = setTimeout(() => {
        setMessages(
          messages.map((msg) =>
            msg === typingMessage
              ? {
                  ...msg,
                  text: typingMessage.fullText!.substring(
                    0,
                    typingMessage.text.length + 3
                  ), // Process 3 characters at once
                }
              : msg
          )
        );
        scrollToBottom();
      }, 5); // Faster typing speed (5ms)

      return () => clearTimeout(timer);
    } else if (
      typingMessage &&
      typingMessage.text.length === typingMessage.fullText!.length
    ) {
      // Typing animation finished
      setMessages(
        messages.map((msg) =>
          msg === typingMessage ? { ...msg, isTyping: false } : msg
        )
      );
    }
  }, [messages]);

  // Group chats by date
  const groupChatsByDate = (chatList: Chat[]): ChatGroup[] => {
    const grouped: ChatGroup[] = [];
    const dateMap: { [key: string]: Chat[] } = {};

    // Group by date
    chatList.forEach((chat) => {
      const date = new Date(chat.lastActivityAt || chat.createdAt);
      const dateString = date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      if (!dateMap[dateString]) {
        dateMap[dateString] = [];
      }
      dateMap[dateString].push(chat);
    });

    // Sort dates in descending order
    Object.keys(dateMap)
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())
      .forEach((date) => {
        grouped.push({
          date,
          messages: dateMap[date].map((chat) => ({
            id: chat._id,
            title: chat.name,
            highlighted: chat._id === activeChat,
          })),
        });
      });

    return grouped;
  };

  // Load chats
  const loadChats = async (): Promise<void> => {
    try {
      setLoading(true);
      const response = await chatApi.getChats();
      if (response?.data?.items) {
        const sortedChats = response.data.items.sort(
          (a: Chat, b: Chat) =>
            new Date(b.lastActivityAt).getTime() -
            new Date(a.lastActivityAt).getTime()
        );
        setChats(sortedChats);
      }
    } catch (error) {
      console.error("Error loading chats:", error);
    } finally {
      setLoading(false);
    }
  };

  // Load messages for active chat
  const loadMessages = async (
    chatId: string,
    resetPage = false
  ): Promise<void> => {
    try {
      // Don't try to load messages for temporary chats
      if (chatId.startsWith("temp-")) {
        return;
      }

      setMessageLoading(true);
      const currentPage = resetPage ? 1 : page;
      const response = await chatApi.getChatMessages(chatId, currentPage);

      if (response?.success && response.data) {
        // Handle different response structures - the backend might return different formats
        const items = response.data.items || [];
        const totalPages =
          response.data.totalPages || response.data.meta?.totalPages || 1;
        const total = response.data.total || 0;

        // Update message count for smart naming
        if (resetPage) {
          setMessageCount(total);
        }

        const newMessages = items
          .map((msg: any) => ({
            text: msg.content,
            sender: msg.role === "user" ? "user" : "bot",
            timestamp: new Date(msg.createdAt),
          }))
          .reverse(); // Reverse to show oldest first

        // Filter out the initial "Hello, I'd like to start a new conversation." message and its response
        const filteredMessages = newMessages.filter(
          (msg: any, index: any, array: any) => {
            // Skip the first message if it's the standard greeting
            if (
              index === 0 &&
              msg.text === "Hello, I'd like to start a new conversation."
            ) {
              // Also skip the immediate response to this message (if there is one)
              return false;
            }
            // Skip the response to the greeting (the second message)
            if (
              index === 1 &&
              array[0]?.text === "Hello, I'd like to start a new conversation."
            ) {
              return false;
            }
            return true;
          }
        );

        if (resetPage) {
          setMessages(filteredMessages);
          setPage(1);
        } else {
          setMessages((prev) => [...filteredMessages, ...prev]);
        }

        setHasMore(currentPage < totalPages);
      } else {
        // If there was an error but we're not on first page, keep existing messages
        if (resetPage) {
          setMessages([]);
        }
        setHasMore(false);
      }
    } catch (error) {
      console.error("Error loading messages:", error);
      // Handle error gracefully without crashing the UI
      if (resetPage) {
        setMessages([]);
      }
      setHasMore(false);
    } finally {
      setMessageLoading(false);
    }
  };

  // Create new chat
  const createNewChat = async (customName?: string): Promise<void> => {
    try {
      // First create a placeholder chat in the UI for immediate feedback
      const tempChatId = `temp-${Date.now()}`;
      const newChat: Chat = {
        _id: tempChatId,
        name: customName || "New conversation",
        description: "Starting a new conversation...",
        lastActivityAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        messageCount: 0,
      };

      // Add the temporary chat to the list
      setChats((prev) => [newChat, ...prev]);

      // Show it as active
      setActiveChat(tempChatId);

      // Start with an empty message list for fresh UI
      setMessages([]);

      // Now actually create the chat on the server (with hidden initialization)
      const initialMessage = "Hello, I'd like to start a new conversation.";
      const response = await chatApi.createChat({
        initialMessage,
        name: customName, // Pass the custom name if provided
      });

      if (response?.data?.chat) {
        // Once we get a response, update the active chat ID
        const chatData = response.data.chat;
        setActiveChat(chatData._id);

        // Update the chat list but only on initial creation
        await loadChatsOnce();

        // Update the current chat in the list
        setChats((prev) =>
          prev.map((chat) =>
            chat._id === tempChatId
              ? { ...chat, _id: chatData._id, name: chatData.name }
              : chat
          )
        );

        // Don't show the initial messages in the UI
        // This keeps the chat looking fresh
      }
    } catch (error) {
      console.error("Error creating new chat:", error);
      // Show error message to user
      setMessages((prev) => [
        ...prev,
        {
          text: "Sorry, there was an error creating a new chat. Please try again.",
          sender: "bot",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Send message
  const sendMessage = async (): Promise<void> => {
    if (!message.trim() || !activeChat) return;

    const userMessageText = message.trim();
    setMessage(""); // Clear input immediately for better UX

    try {
      // Add message to UI immediately
      const userMessage: Message = {
        text: userMessageText,
        sender: "user",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMessage]);

      // Show waiting indicator with wave effect
      const waitingIndicator: Message = {
        text: "Waiting for response...",
        sender: "bot",
        timestamp: new Date(),
        isWaiting: true,
      };
      setMessages((prev) => [...prev, waitingIndicator]);

      // Scroll to bottom
      scrollToBottom();

      // Skip API call for temporary chats
      if (activeChat.startsWith("temp-")) {
        // For temporary chats, we'll just simulate a response
        setTimeout(() => {
          // Remove waiting indicator
          setMessages((prev) => prev.filter((m) => !m.isWaiting));

          // Add simulated response with typing effect
          const botResponse =
            "I'm here to help! What would you like to discuss today?";
          const botMessage: Message = {
            text: "",
            fullText: botResponse,
            sender: "bot",
            timestamp: new Date(),
            isTyping: true,
          };
          setMessages((prev) => [...prev, botMessage]);

          // Generate a chat name after the second message
          if (messages.length >= 3) {
            generateChatName();
          }

          scrollToBottom();
        }, 500);
        return;
      }

      // Send to API
      const response = await chatApi.sendMessage({
        chatId: activeChat,
        content: userMessageText,
      });

      // Remove waiting indicator
      setMessages((prev) => prev.filter((m) => !m.isWaiting));

      if (response?.data?.assistantMessage) {
        // Add real response with typing effect
        const responseText = response.data.assistantMessage.content;
        const botMessage: Message = {
          text: "",
          fullText: responseText,
          sender: "bot",
          timestamp: new Date(response.data.assistantMessage.createdAt),
          isTyping: true,
        };
        setMessages((prev) => [...prev, botMessage]);

        // Increment message count
        setMessageCount((prev) => prev + 2); // +2 because we added both user message and bot response

        // Check if it's time to generate a chat name
        // If this is the first real exchange (messages.length would be 3-4 including typing indicator)
        if (messageCount === 0 || messageCount === 2) {
          generateChatName();
        }
      } else {
        // Add fallback message if API call failed
        const errorMessage: Message = {
          text: "Sorry, I couldn't process your message. Please try again.",
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      // Remove waiting indicator if there was an error
      setMessages((prev) => prev.filter((m) => !m.isWaiting));
      // Add error message
      const errorMessage: Message = {
        text: "Sorry, I couldn't send your message. Please check your connection and try again.",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      scrollToBottom();
    }
  };

  // Generate chat name based on conversation
  const generateChatName = async (): Promise<void> => {
    // Skip for temporary chats
    if (!activeChat || activeChat.startsWith("temp-")) return;

    try {
      // Get conversation context
      const conversationText = messages
        .slice(0, 4) // Take first few messages
        .map((msg) => msg.text)
        .join(" ");

      // Call the API to generate a title
      const response = await chatApi.generateChatTitle(
        activeChat,
        conversationText
      );

      if (response?.success && response.data) {
        // Update local chat list with the new name
        setChats((prevChats) =>
          prevChats.map((chat) =>
            chat._id === activeChat
              ? { ...chat, name: response.data.name }
              : chat
          )
        );
      }
    } catch (error) {
      console.error("Error generating chat name:", error);
    }
  };

  // Handle chat selection
  const handleChatSelect = (chatId: string): void => {
    if (chatId !== activeChat) {
      setActiveChat(chatId);

      // For temporary chats, keep the existing messages
      if (chatId.startsWith("temp-")) {
        return;
      }

      // For real chats, load messages from the server
      loadMessages(chatId, true);
    }
  };

  // Handle chat renaming
  const handleSaveChatName = async (): Promise<void> => {
    if (!activeChat || !newChatName.trim()) {
      setShowEditNameInput(false);
      return;
    }

    try {
      // For temporary chats, just update local state
      if (activeChat.startsWith("temp-")) {
        setChats((prevChats) =>
          prevChats.map((chat) =>
            chat._id === activeChat ? { ...chat, name: newChatName } : chat
          )
        );
      } else {
        // For real chats, call the API
        const response = await chatApi.updateChat(activeChat, newChatName);

        // If API call successful, update local state
        if (response?.success) {
          setChats((prevChats) =>
            prevChats.map((chat) =>
              chat._id === activeChat ? { ...chat, name: newChatName } : chat
            )
          );
        }
      }
    } catch (error) {
      console.error("Error updating chat name:", error);
    } finally {
      setShowEditNameInput(false);
      setNewChatName("");
    }
  };

  // Load more messages (pagination)
  const loadMoreMessages = (): void => {
    if (activeChat && hasMore && !messageLoading) {
      setPage((prev) => prev + 1);
      loadMessages(activeChat);
    }
  };

  // Scroll to bottom of messages
  const scrollToBottom = (): void => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50); // Faster scroll
  };

  // Handle key press for sending message
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  // Handle key press for editing chat name
  const handleNameKeyPress = (
    e: React.KeyboardEvent<HTMLInputElement>
  ): void => {
    if (e.key === "Enter") {
      handleSaveChatName();
    } else if (e.key === "Escape") {
      setShowEditNameInput(false);
      setNewChatName("");
    }
  };

  // Initialize edit chat name
  const startEditingChatName = (): void => {
    const currentChat = chats.find((chat) => chat._id === activeChat);
    if (currentChat) {
      setNewChatName(currentChat.name);
      setShowEditNameInput(true);
    }
  };

  // Auto-rename chat after a few messages
  useEffect(() => {
    // Only apply auto-renaming for temporary chats
    if (activeChat?.startsWith("temp-") && messages.length >= 3) {
      // Extract the conversation content for naming
      const conversationContent = messages
        .map((msg) => msg.text)
        .join(" ")
        .substring(0, 100);

      // Generate a better name based on conversation
      const suggestedNames = [
        "Discussing " +
          conversationContent.split(" ").slice(0, 3).join(" ") +
          "...",
        conversationContent.split(" ").slice(0, 5).join(" ") + "...",
        "Conversation about " + conversationContent.split(" ")[0] + "...",
      ];

      // Pick a name randomly from the suggestions
      const newName =
        suggestedNames[Math.floor(Math.random() * suggestedNames.length)];

      // Update the temporary chat with a better name
      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat._id === activeChat ? { ...chat, name: newName } : chat
        )
      );
    }
  }, [activeChat, messages]);

  // Initial load
  useEffect(() => {
    if (user?.tokens?.access?.token) {
      loadChats();
    }
  }, [user]);

  // This tracks if we've loaded the chats initially
  const [initialLoadDone, setInitialLoadDone] = useState(false);

  // Replace loadChats with a version that only loads on first call
  const loadChatsOnce = async (): Promise<void> => {
    if (!initialLoadDone) {
      await loadChats();
      setInitialLoadDone(true);
    }
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages]);

  // Format timestamp for messages
  const formatMessageTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // Formatted and grouped chats for UI
  const groupedChats = groupChatsByDate(chats);

  // UI Components
  const WaveLoadingDots = () => (
    <div className="flex space-x-2 justify-center items-center h-6">
      <div
        className="w-2 h-2 bg-[#3C2998] rounded-full animate-[wave_1s_ease-in-out_infinite]"
        style={{ animationDelay: "0s" }}
      ></div>
      <div
        className="w-2 h-2 bg-[#3C2998] rounded-full animate-[wave_1s_ease-in-out_infinite]"
        style={{ animationDelay: "0.1s" }}
      ></div>
      <div
        className="w-2 h-2 bg-[#3C2998] rounded-full animate-[wave_1s_ease-in-out_infinite]"
        style={{ animationDelay: "0.2s" }}
      ></div>
    </div>
  );

  return (
    <>
      <div className="bg-white p-4 px-5 border-b border-[#F1F1F4]">
        <Header isSearchBar={false} title={"CAITA Chat"} />
      </div>

      <div className="flex flex-col lg:flex-row h-[calc(100vh-72px)]">
        {/* Sidebar: Chat List */}
        <div className="w-full lg:w-[20%] bg-white p-4 border-r border-l border-[#F1F1F4] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Chats</h2>
            <button
              onClick={() => createNewChat()}
              className="p-2 text-[#3C2998] hover:bg-[rgba(60,41,152,0.1)] rounded-full transition-colors"
              title="New Chat"
            >
              <PlusIcon />
            </button>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : groupedChats.length === 0 ? (
            <div className="text-center text-gray-500 my-8">
              No chats yet. Start a new conversation!
            </div>
          ) : (
            groupedChats.map((section, index) => (
              <div key={index} className="mb-4">
                <h3 className="text-[14px] text-[#111827] font-medium mb-3">
                  {section?.date}
                </h3>
                {section?.messages?.map((chat: any, idx: number) => (
                  <div
                    key={idx}
                    className={`p-2 rounded-lg cursor-pointer truncate ${
                      chat.id === activeChat
                        ? "bg-[linear-gradient(124deg,rgba(106,13,173,0.1)_0%,rgba(178,34,34,0.1)_100%)] text-[#B22222]"
                        : "hover:bg-gray-100"
                    }`}
                    onClick={() => handleChatSelect(chat.id)}
                  >
                    {chat?.title}
                  </div>
                ))}
              </div>
            ))
          )}
        </div>

        {/* Chat Window */}
        <div className="flex flex-col flex-1 bg-gray-50 w-full lg:w-[80%]">
          <div className="flex gap-3 bg-[#F7F6FB] rounded-lg p-4 m-4">
            <p>
              <LockIcon />
            </p>
            <p className="text-[#3C2998] font-normal text-[14px]">
              All messages are end-to-end encrypted for your privacy. Only
              crisis summaries may be shared with your clinician for safety.
            </p>
          </div>

          {/* Chat title with edit option */}
          {activeChat && (
            <div className="px-6 my-2">
              {showEditNameInput ? (
                <div className="flex items-center">
                  <input
                    type="text"
                    value={newChatName}
                    onChange={(e) => setNewChatName(e.target.value)}
                    onKeyDown={handleNameKeyPress}
                    className="flex-1 p-2 border border-[#3C2998] rounded-lg focus:outline-none"
                    autoFocus
                  />
                  <button
                    onClick={handleSaveChatName}
                    className="ml-2 px-3 py-2 bg-[#3C2998] text-white rounded-lg"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setShowEditNameInput(false)}
                    className="ml-2 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex items-center">
                  <h2 className="text-xl font-medium text-[#3C2998]">
                    {chats.find((c) => c._id === activeChat)?.name || "Chat"}
                  </h2>
                  <button
                    onClick={startEditingChatName}
                    className="ml-2 p-1 text-[#3C2998] hover:bg-[rgba(60,41,152,0.1)] rounded-full"
                    title="Edit chat name"
                  >
                    <EditIcon />
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="px-4 flex-1 overflow-y-auto">
            <div className="bg-white mt-2 px-4 sm:px-8 lg:px-16 rounded-xl h-[calc(100vh-248px)] flex flex-col">
              {/* Messages loading indicator */}
              {activeChat ? (
                <div className="flex-1 overflow-y-auto py-4">
                  {messageLoading && page === 1 ? (
                    <LoadingSpinner />
                  ) : (
                    <>
                      {hasMore && (
                        <div className="text-center my-2">
                          <button
                            onClick={loadMoreMessages}
                            className="text-[#3C2998] text-sm hover:underline"
                            disabled={messageLoading}
                          >
                            {messageLoading
                              ? "Loading..."
                              : "Load earlier messages"}
                          </button>
                        </div>
                      )}

                      {messages.length === 0 ? (
                        <div className="text-center text-gray-500 my-8">
                          No messages yet. Start the conversation!
                        </div>
                      ) : (
                        messages.map((message, index) => (
                          <div
                            key={index}
                            className={`flex ${
                              message?.sender === "user"
                                ? "justify-end"
                                : "justify-start"
                            } mb-4`}
                          >
                            <div className="flex flex-col">
                              <div
                                className={`text-[#141B34] font-normal text-[12px] md:text-[16px] rounded-xl p-6 ${
                                  message?.sender === "user"
                                    ? "bg-[#3C29980A] max-w-[70%] md:max-w-[60%] lg:max-w-[42%]"
                                    : "bg-[#FFFCFC] max-w-[70%] md:max-w-[70%] lg:max-w-[56%]"
                                }`}
                              >
                                {message.isWaiting ? (
                                  <div className="flex items-center">
                                    <WaveLoadingDots />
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
                              {/* Timestamp shown below each message */}
                              <div
                                className={`text-gray-400 text-xs mt-1 ${
                                  message?.sender === "user"
                                    ? "text-right"
                                    : "text-left"
                                }`}
                              >
                                {message.timestamp &&
                                  formatMessageTime(message.timestamp)}
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                      <div ref={messagesEndRef} />
                    </>
                  )}
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center text-gray-500 p-8">
                    <p className="mb-4 text-lg">Welcome to CAITA Chat</p>
                    <p className="mb-6">
                      Start a new conversation or select an existing chat from
                      the sidebar
                    </p>
                    <button
                      onClick={() => createNewChat()}
                      className="px-6 py-3 bg-[#3C2998] text-white rounded-lg hover:bg-opacity-90 transition-all"
                    >
                      <span className="flex items-center justify-center">
                        <PlusIcon />
                        <span className="ml-2">Start New Chat</span>
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Message input */}
              {activeChat && (
                <>
                  <div className="p-3 flex items-center mt-4 mb-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        placeholder="Message..."
                        className="w-full p-2 pl-12 pr-12 rounded-full h-[64px] shadow-lg focus:outline-none"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        disabled={messageLoading && page === 1}
                      />
                      <label className="absolute left-4 top-1/2 transform -translate-y-1/2 cursor-pointer">
                        <FileupLoadIcon />
                        <input type="file" className="hidden" />
                      </label>
                      <span
                        className={`absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer ${
                          !message.trim() ? "opacity-50" : ""
                        }`}
                        onClick={sendMessage}
                      >
                        <ArrowUpIcon />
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
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatUI;
