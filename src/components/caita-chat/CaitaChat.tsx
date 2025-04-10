import { Header } from "@components/Header";
import { useState, useEffect, useRef } from "react";
import { ArrowUpicon, FileupLoadIcon, LockIcon, PlusIcon,EditIcon } from "@svg";
import ChatApi from "@api/chatApi";
import { useSelector } from "react-redux";
// import { ArrowUpicon, FileupLoadIcon } from "@svg";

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
  isTyping?: boolean; 
  fullText?: string; 
  isWaiting?: boolean; 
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


  useEffect(() => {

    const typingMessage = messages.find((msg) => msg.isTyping && msg.fullText);

    if (
      typingMessage &&
      typingMessage.text.length < typingMessage.fullText!.length
    ) {
  
      const timer = setTimeout(() => {
        setMessages(
          messages.map((msg) =>
            msg === typingMessage
              ? {
                  ...msg,
                  text: typingMessage.fullText!.substring(
                    0,
                    typingMessage.text.length + 3
                  ),
                }
              : msg
          )
        );
        scrollToBottom();
      }, 5); 

      return () => clearTimeout(timer);
    } else if (
      typingMessage &&
      typingMessage.text.length === typingMessage.fullText!.length
    ) {
     
      setMessages(
        messages.map((msg) =>
          msg === typingMessage ? { ...msg, isTyping: false } : msg
        )
      );
    }
  }, [messages]);


  const groupChatsByDate = (chatList: Chat[]): ChatGroup[] => {
    const grouped: ChatGroup[] = [];
    const dateMap: { [key: string]: Chat[] } = {};

  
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

 
  const loadMessages = async (
    chatId: string,
    resetPage = false
  ): Promise<void> => {
    try {
      
      if (chatId.startsWith("temp-")) {
        return;
      }

      setMessageLoading(true);
      const currentPage = resetPage ? 1 : page;
      const response = await chatApi.getChatMessages(chatId, currentPage);

      if (response?.success && response.data) {
        
        const items = response.data.items || [];
        const totalPages =
          response.data.totalPages || response.data.meta?.totalPages || 1;
        const total = response.data.total || 0;
        if (resetPage) {
          setMessageCount(total);
        }

        const newMessages = items
          .map((msg: { content: string; role: string; createdAt: string }) => ({
            text: msg.content,
            sender: msg.role === "user" ? "user" : "bot",
            timestamp: new Date(msg.createdAt),
          }))
          .reverse(); 

        const filteredMessages = newMessages.filter(
          (msg: Message, index: number, array: Message[]) => {
           
            if (
              index === 0 &&
              msg.text === "Hello, I'd like to start a new conversation."
            ) {
              
              return false;
            }
            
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
        
        if (resetPage) {
          setMessages([]);
        }
        setHasMore(false);
      }
    } catch (error) {
      console.error("Error loading messages:", error);
      
      if (resetPage) {
        setMessages([]);
      }
      setHasMore(false);
    } finally {
      setMessageLoading(false);
    }
  };

  
  const createNewChat = async (customName?: string): Promise<void> => {
    try {
     
      const tempChatId = `temp-${Date.now()}`;
      const newChat: Chat = {
        _id: tempChatId,
        name: customName || "New conversation",
        description: "Starting a new conversation...",
        lastActivityAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        messageCount: 0,
      };
  
      setChats((prev) => [newChat, ...prev]);
      setActiveChat(tempChatId);
      setMessages([]);
 
      const initialMessage = "Hello, I'd like to start a new conversation.";
      const response = await chatApi.createChat({
        initialMessage,
        name: customName,
      });
 
      if (response?.data?.chat) {
        const chatData = response.data.chat;
        setActiveChat(chatData._id); 
 
        await loadChatsOnce(); 
 
        setChats((prev) =>
          prev.map((chat) =>
            chat._id === tempChatId
              ? { ...chat, _id: chatData._id, name: chatData.name } 
              : chat
          )
        );
 
      }
    } catch (error) {
      console.error("Error creating new chat:", error);
     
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

 
  const sendMessage = async (): Promise<void> => {
    if (!message.trim() || !activeChat) return;

    const userMessageText = message.trim();
    setMessage(""); 

    try {
 
      const userMessage: Message = {
        text: userMessageText,
        sender: "user",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMessage]);


      const waitingIndicator: Message = {
        text: "Waiting for response...",
        sender: "bot",
        timestamp: new Date(),
        isWaiting: true,
      };
      setMessages((prev) => [...prev, waitingIndicator]);

      scrollToBottom();

      
      if (activeChat.startsWith("temp-")) {
      
        setTimeout(() => {
            
          setMessages((prev) => prev.filter((m) => !m.isWaiting));

            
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

            
          if (messages.length >= 3) {
            generateChatName();
          }

          scrollToBottom();
        }, 500);
        return;
      }

  
      const response = await chatApi.sendMessage({
        chatId: activeChat,
        content: userMessageText,
      });

    
      setMessages((prev) => prev.filter((m) => !m.isWaiting));

      if (response?.data?.assistantMessage) {
      
        const responseText = response.data.assistantMessage.content;
        const botMessage: Message = {
          text: "",
          fullText: responseText,
          sender: "bot",
          timestamp: new Date(response.data.assistantMessage.createdAt),
          isTyping: true,
        };
        setMessages((prev) => [...prev, botMessage]);

        setMessageCount((prev) => prev + 2);  

        if (messageCount === 0 || messageCount === 2) {
          generateChatName();
        }
      } else {
          
        const errorMessage: Message = {
          text: "Sorry, I couldn't process your message. Please try again.",
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error("Error sending message:", error);
        
      setMessages((prev) => prev.filter((m) => !m.isWaiting));
      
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

  const generateChatName = async (): Promise<void> => {
      
    if (!activeChat || activeChat.startsWith("temp-")) return;

    try {
        
      const conversationText = messages
        .slice(0, 4)  
        .map((msg) => msg.text)
        .join(" ");

        
      const response = await chatApi.generateChatTitle(
        activeChat,
        conversationText
      );

      if (response?.success && response.data) {
        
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

  const handleChatSelect = (chatId: string): void => {
    if (chatId !== activeChat) {
      setActiveChat(chatId);

        
      if (chatId.startsWith("temp-")) {
        return;
      }

        
      loadMessages(chatId, true);
    }
  };


  const handleSaveChatName = async (): Promise<void> => {
    if (!activeChat || !newChatName.trim()) {
      setShowEditNameInput(false);
      return;
    }

    try {
      
      if (activeChat.startsWith("temp-")) {
        setChats((prevChats) =>
          prevChats.map((chat) =>
            chat._id === activeChat ? { ...chat, name: newChatName } : chat
          )
        );
      } else {
          
        const response = await chatApi.updateChat(activeChat, newChatName);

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

  const loadMoreMessages = (): void => {
    if (activeChat && hasMore && !messageLoading) {
      setPage((prev) => prev + 1);
      loadMessages(activeChat);
    }
  };

    const scrollToBottom = (): void => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50); // Faster scroll
  };
 
    
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };
 
  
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

  const startEditingChatName = (): void => {
    const currentChat = chats.find((chat) => chat._id === activeChat);
    if (currentChat) {
      setNewChatName(currentChat.name);
      setShowEditNameInput(true);
    }
  };


  useEffect(() => {
      
    if (activeChat?.startsWith("temp-") && messages.length >= 3) {
    
      const conversationContent = messages
        .map((msg) => msg.text)
        .join(" ")
        .substring(0, 100);

    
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


  const [initialLoadDone, setInitialLoadDone] = useState(false);


  const loadChatsOnce = async (): Promise<void> => {
    if (!initialLoadDone) {
      await loadChats();
      setInitialLoadDone(true);
    }
  };


  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages]);


  const formatMessageTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };


  const groupedChats = groupChatsByDate(chats);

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
                {section?.messages?.map((chat: { id: string; title: string; highlighted: boolean }, idx: number) => (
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
                                    ? "bg-[#3C29980A] self-end max-w-[80%]"
                                    : "bg-[#FFFCFC] self-start max-w-[80%]"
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

                              <div
                                className={`text-gray-400 text-xs mt-1 ${
                                  message?.sender === "user"
                                    ? "text-right self-end"
                                    : "text-left self-start"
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
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatUI;
