import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { Header } from "@components/Header";
import {
  ArrowUpicon,
  FileupLoadIcon,
  LockIcon,
  PlusIcon,
} from "@svg";
import ChatApi from "./api/chatApi";
import { Link } from "react-router";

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
  const [currentChat, setCurrentChat] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [chatList, setChatList] = useState<Chat[]>([]);
  const [messageHistory, setMessageHistory] = useState<Message[]>([]);
  const [isMessagesLoading, setIsMessagesLoading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasMoreMessages, setHasMoreMessages] = useState<boolean>(true);
  const [showNameEditor, setShowNameEditor] = useState<boolean>(false);
  const [updatedChatName, setUpdatedChatName] = useState<string>("");
  const [totalMessages, setTotalMessages] = useState<number>(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatApiInstance = new ChatApi();
  const userData = useSelector(
    (state: UserState) => state.user_store?.user_info
  );

  useEffect(() => {
    const typingMsg = messageHistory.find(
      (msg) => msg.isTyping && msg.fullText
    );

    if (typingMsg && typingMsg.text.length < typingMsg.fullText!.length) {
      const timer = setTimeout(() => {
        setMessageHistory(
          messageHistory.map((msg) =>
            msg === typingMsg
              ? {
                  ...msg,
                  text: typingMsg.fullText!.substring(
                    0,
                    typingMsg.text.length + 3
                  ),
                }
              : msg
          )
        );
        scrollToBottom();
      }, 5);

      return () => clearTimeout(timer);
    } else if (
      typingMsg &&
      typingMsg.text.length === typingMsg.fullText!.length
    ) {
      setMessageHistory(
        messageHistory.map((msg) =>
          msg === typingMsg ? { ...msg, isTyping: false } : msg
        )
      );
    }
  }, [messageHistory]);

  const organizeChatsByDate = (chats: Chat[]): ChatGroup[] => {
    const groupedChats: ChatGroup[] = [];
    const dateGroups: { [key: string]: Chat[] } = {};

    chats.forEach((chat) => {
      const dateObj = new Date(chat.lastActivityAt || chat.createdAt);
      const formattedDate = dateObj.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      if (!dateGroups[formattedDate]) {
        dateGroups[formattedDate] = [];
      }
      dateGroups[formattedDate].push(chat);
    });

    Object.keys(dateGroups)
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())
      .forEach((date) => {
        groupedChats.push({
          date,
          messages: dateGroups[date].map((chat) => ({
            id: chat._id,
            title: chat.name,
            highlighted: chat._id === currentChat,
          })),
        });
      });

    return groupedChats;
  };

  const fetchChats = async (): Promise<void> => {
    try {
      setIsLoading(true);
      const response = await chatApiInstance.getChats();
      if (response?.data?.items) {
        const sortedChats = response.data.items.sort(
          (a: Chat, b: Chat) =>
            new Date(b.lastActivityAt).getTime() -
            new Date(a.lastActivityAt).getTime()
        );
        setChatList(sortedChats);
      }
    } catch (error) {
      console.error("Error fetching chats:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMessages = async (
    chatId: string,
    resetPagination = false
  ): Promise<void> => {
    try {
      if (chatId.startsWith("temp-")) {
        return;
      }

      setIsMessagesLoading(true);
      const pageToLoad = resetPagination ? 1 : currentPage;
      const response = await chatApiInstance.getChatMessages(
        chatId,
        pageToLoad
      );

      if (response?.success && response.data) {
        const messages = response.data.items || [];
        const pages =
          response.data.totalPages || response.data.meta?.totalPages || 1;
        const count = response.data.total || 0;
        if (resetPagination) {
          setTotalMessages(count);
        }

        const formattedMessages = messages
          .map((msg: { content: string; role: string; createdAt: string }) => ({
            text: msg.content,
            sender: msg.role === "user" ? "user" : "bot",
            timestamp: new Date(msg.createdAt),
          }))
          .reverse();

        const filteredMsgs = formattedMessages.filter(
          (msg: Message, idx: number, arr: Message[]) => {
            if (
              idx === 0 &&
              msg.text === "Hello, I'd like to start a new conversation."
            ) {
              return false;
            }
            if (
              idx === 1 &&
              arr[0]?.text === "Hello, I'd like to start a new conversation."
            ) {
              return false;
            }
            return true;
          }
        );

        if (resetPagination) {
          setMessageHistory(filteredMsgs);
          setCurrentPage(1);
        } else {
          setMessageHistory((prev) => [...filteredMsgs, ...prev]);
        }

        setHasMoreMessages(pageToLoad < pages);
      } else {
        if (resetPagination) {
          setMessageHistory([]);
        }
        setHasMoreMessages(false);
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
      if (resetPagination) {
        setMessageHistory([]);
      }
      setHasMoreMessages(false);
    } finally {
      setIsMessagesLoading(false);
    }
  };

  const handleNewChat = async (customName?: string): Promise<void> => {
    try {
      const tempId = `temp-${Date.now()}`;
      // const newChatData: Chat = {
      //   _id: tempId,
      //   name: customName || "New conversation",
      //   description: "Starting a new conversation...",
      //   lastActivityAt: new Date().toISOString(),
      //   createdAt: new Date().toISOString(),
      //   messageCount: 0,
      // };

      // setChatList((prev) => [newChatData, ...prev]);
      setCurrentChat(tempId);
      setMessageHistory([]);

      const firstMessage = "Hello, I'd like to start a new conversation.";
      const response = await chatApiInstance.createChat({
        initialMessage: firstMessage,
        name: customName,
      });

      if (response?.data?.chat) {
        const chatInfo = response.data.chat;
        setCurrentChat(chatInfo._id);

        await loadInitialChats();

        setChatList((prev) =>
          prev.map((chat) =>
            chat._id === tempId
              ? { ...chat, _id: chatInfo._id, name: chatInfo.name }
              : chat
          )
        );
      }
    } catch (error) {
      console.error("Error creating chat:", error);
      setMessageHistory((prev) => [
        ...prev,
        {
          text: "Sorry, there was an error creating a new chat. Please try again.",
          sender: "bot",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const postMessage = async (): Promise<void> => {
    if (!messageInput.trim() || !currentChat) return;

    const userMsg = messageInput.trim();
    setMessageInput("");

    try {
      const userMessage: Message = {
        text: userMsg,
        sender: "user",
        timestamp: new Date(),
      };
      setMessageHistory((prev) => [...prev, userMessage]);

      const waitingMsg: Message = {
        text: "Waiting for response...",
        sender: "bot",
        timestamp: new Date(),
        isWaiting: true,
      };
      setMessageHistory((prev) => [...prev, waitingMsg]);

      scrollToBottom();

      if (currentChat.startsWith("temp-")) {
        setTimeout(() => {
          setMessageHistory((prev) => prev.filter((m) => !m.isWaiting));

          const botReply =
            "I'm here to help! What would you like to discuss today?";
          const botMsg: Message = {
            text: "",
            fullText: botReply,
            sender: "bot",
            timestamp: new Date(),
            isTyping: true,
          };
          setMessageHistory((prev) => [...prev, botMsg]);

          if (messageHistory.length >= 3) {
            createChatTitle();
          }

          scrollToBottom();
        }, 500);
        return;
      }

      const response = await chatApiInstance.sendMessage({
        chatId: currentChat,
        content: userMsg,
      });

      setMessageHistory((prev) => prev.filter((m) => !m.isWaiting));

      if (response?.data?.assistantMessage) {
        const reply = response.data.assistantMessage.content;
        const botMsg: Message = {
          text: "",
          fullText: reply,
          sender: "bot",
          timestamp: new Date(response.data.assistantMessage.createdAt),
          isTyping: true,
        };
        setMessageHistory((prev) => [...prev, botMsg]);

        setTotalMessages((prev) => prev + 2);

        if (totalMessages === 0 || totalMessages === 2) {
          createChatTitle();
        }
      } else {
        const errorMsg: Message = {
          text: "Sorry, I couldn't process your message. Please try again.",
          sender: "bot",
          timestamp: new Date(),
        };
        setMessageHistory((prev) => [...prev, errorMsg]);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessageHistory((prev) => prev.filter((m) => !m.isWaiting));
      const errorMsg: Message = {
        text: "Sorry, I couldn't send your message. Please check your connection and try again.",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessageHistory((prev) => [...prev, errorMsg]);
    } finally {
      scrollToBottom();
    }
  };

  const createChatTitle = async (): Promise<void> => {
    if (!currentChat || currentChat.startsWith("temp-")) return;

    try {
      const conversation = messageHistory
        .slice(0, 4)
        .map((msg) => msg.text)
        .join(" ");

      const response = await chatApiInstance.generateChatTitle(
        currentChat,
        conversation
      );

      if (response?.success && response.data) {
        setChatList((prev) =>
          prev.map((chat) =>
            chat._id === currentChat
              ? { ...chat, name: response.data.name }
              : chat
          )
        );
      }
    } catch (error) {
      console.error("Error generating title:", error);
    }
  };

  const selectChat = (chatId: string): void => {
    if (chatId !== currentChat) {
      setCurrentChat(chatId);

      if (chatId.startsWith("temp-")) {
        return;
      }

      fetchMessages(chatId, true);
    }
  };

  const saveChatName = async (): Promise<void> => {
    if (!currentChat || !updatedChatName.trim()) {
      setShowNameEditor(false);
      return;
    }

    try {
      if (currentChat.startsWith("temp-")) {
        setChatList((prev) =>
          prev.map((chat) =>
            chat._id === currentChat ? { ...chat, name: updatedChatName } : chat
          )
        );
      } else {
        const response = await chatApiInstance.updateChat(
          currentChat,
          updatedChatName
        );

        if (response?.success) {
          setChatList((prev) =>
            prev.map((chat) =>
              chat._id === currentChat
                ? { ...chat, name: updatedChatName }
                : chat
            )
          );
        }
      }
    } catch (error) {
      console.error("Error updating name:", error);
    } finally {
      setShowNameEditor(false);
      setUpdatedChatName("");
    }
  };

  const loadPreviousMessages = (): void => {
    if (currentChat && hasMoreMessages && !isMessagesLoading) {
      setCurrentPage((prev) => prev + 1);
      fetchMessages(currentChat);
    }
  };

  const scrollToBottom = (): void => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  const handleEnterKey = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      postMessage();
    }
  };

  const handleNameEditKey = (
    e: React.KeyboardEvent<HTMLInputElement>
  ): void => {
    if (e.key === "Enter") {
      saveChatName();
    } else if (e.key === "Escape") {
      setShowNameEditor(false);
      setUpdatedChatName("");
    }
  };

  // const editChatName = (): void => {
  //   const chat = chatList.find((c) => c._id === currentChat);
  //   if (chat) {
  //     setUpdatedChatName(chat.name);
  //     setShowNameEditor(true);
  //   }
  // };

  useEffect(() => {
    if (currentChat?.startsWith("temp-") && messageHistory.length >= 3) {
      const content = messageHistory
        .map((msg) => msg.text)
        .join(" ")
        .substring(0, 100);

      const names = [
        "Discussing " + content.split(" ").slice(0, 3).join(" ") + "...",
        content.split(" ").slice(0, 5).join(" ") + "...",
        "Conversation about " + content.split(" ")[0] + "...",
      ];

      const newName = names[Math.floor(Math.random() * names.length)];

      setChatList((prev) =>
        prev.map((chat) =>
          chat._id === currentChat ? { ...chat, name: newName } : chat
        )
      );
    }
  }, [currentChat, messageHistory]);

  useEffect(() => {
    if (userData?.tokens?.access?.token) {
      fetchChats();
    }
  }, [userData]);

  const [initialLoadComplete, setInitialLoadComplete] = useState(false);

  const loadInitialChats = async (): Promise<void> => {
    if (!initialLoadComplete) {
      await fetchChats();
      setInitialLoadComplete(true);
    }
  };

  useEffect(() => {
    if (messageHistory.length > 0) {
      scrollToBottom();
    }
  }, [messageHistory]);

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const organizedChats = organizeChatsByDate(chatList);

  const LoadingDots = () => (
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
              onClick={() => handleNewChat()}
              className="p-2 text-[#3C2998] hover:bg-[rgba(60,41,152,0.1)] rounded-full transition-colors cursor-pointer"
              title="New Chat"
            >
              <PlusIcon />
            </button>
          </div>

          {isLoading ? (
            <LoadingSpinner />
          ) : organizedChats.length === 0 ? (
            <div className="text-center text-gray-500 my-8">
              No chats yet. Start a new conversation!
            </div>
          ) : (
            organizedChats.map((group, idx) => (
              <div key={idx} className="mb-4">
                <h3 className="text-[14px] text-[#111827] font-medium mb-3">
                  {group?.date}
                </h3>
                {group?.messages?.map((chat, i) => (
                  <div
                    key={i}
                    className={`p-2 rounded-lg cursor-pointer truncate ${
                      chat.id === currentChat
                        ? "bg-[linear-gradient(124deg,rgba(106,13,173,0.1)_0%,rgba(178,34,34,0.1)_100%)] text-[#B22222]"
                        : "hover:bg-gray-100"
                    }`}
                    onClick={() => selectChat(chat.id)}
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

          {currentChat && (
            <div className="px-6 my-2">
              {showNameEditor ? (
                <div className="flex items-center">
                  <input
                    type="text"
                    value={updatedChatName}
                    onChange={(e) => setUpdatedChatName(e.target.value)}
                    onKeyDown={handleNameEditKey}
                    className="flex-1 p-2 border border-[#3C2998] rounded-lg focus:outline-none"
                    autoFocus
                  />
                  <button
                    onClick={saveChatName}
                    className="ml-2 px-3 py-2 bg-[#3C2998] text-white rounded-lg"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setShowNameEditor(false)}
                    className="ml-2 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              ) 
              : (
                <div className="flex items-center">
                  <h2 className="text-xl font-medium text-[#3C2998]">
                    {/* {chatList.find((c) => c._id === currentChat)?.name ||
                      "Chat"} */}
                  </h2>
                  {/* <button
                    onClick={editChatName}
                    className="ml-2 p-1 text-[#3C2998] hover:bg-[rgba(60,41,152,0.1)] rounded-full"
                    title="Edit chat name"
                  >
                    <EditIcon />
                  </button> */}
                </div>
              )
              }
            </div>
          )}

          <div className="px-4 flex-1 overflow-y-auto">
            <div className="bg-white mt-2 px-4 sm:px-8 lg:px-16 rounded-xl h-[calc(100vh-248px)] flex flex-col">
              {currentChat ? (
                <div className="flex-1 overflow-y-auto py-4">
                  {isMessagesLoading && currentPage === 1 ? (
                    <LoadingSpinner />
                  ) : (
                    <>
                      {hasMoreMessages && (
                        <div className="text-center my-2">
                          <button
                            onClick={loadPreviousMessages}
                            className="text-[#3C2998] text-sm hover:underline"
                            disabled={isMessagesLoading}
                          >
                            {isMessagesLoading
                              ? "Loading..."
                              : "Load earlier messages"}
                          </button>
                        </div>
                      )}

                      {messageHistory.length === 0 ? (
                        <div className="text-center text-gray-500 my-8">
                          No messages yet. Start the conversation!
                        </div>
                      ) : (
                        messageHistory.map((msg, idx) => (
                          <div
                            key={idx}
                            className={`flex ${
                              msg?.sender === "user"
                                ? "justify-end"
                                : "justify-start"
                            } mb-4`}
                          >
                            <div className="flex flex-col max-w-[80%]">
                              <div
                                className={`text-[#141B34] font-normal text-[12px] md:text-[16px] rounded-xl p-4 ${
                                  msg?.sender === "user"
                                    ? "bg-[#3C29980A]"
                                    : "bg-[#FFFCFC]"
                                } whitespace-normal break-words`}
                                style={{
                                  wordSpacing: "0.1em",
                                  lineHeight: "1.5",
                                }}
                              >
                                {msg.isWaiting ? (
                                  <div className="flex items-center">
                                    <LoadingDots />
                                  </div>
                                ) : (
                                  <>
                                    {msg.text}
                                    {msg.isTyping && (
                                      <span className="ml-1 inline-block w-1 h-4 bg-[#3C2998] animate-pulse"></span>
                                    )}
                                  </>
                                )}
                              </div>

                              <div
                                className={`text-gray-400 text-xs mt-1 ${
                                  msg?.sender === "user"
                                    ? "text-right"
                                    : "text-left"
                                }`}
                              >
                                {msg.timestamp && formatTime(msg.timestamp)}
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
                      onClick={() => handleNewChat()} 
                      className="px-6 py-3 bg-gradient-to-r from-[#EDE7F6] to-[#FCE4EC] text cursor-pointer text-black font-medium rounded-lg hover:bg-opacity-90 transition-all"
                    > 
                      <span className="flex items-center justify-center">
                        <PlusIcon />
                        <span className="ml-2">Start New Chat</span>
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {currentChat && (
                <>
                  <div className="p-3 flex items-center mt-4 mb-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        placeholder="Message..."
                        className="w-full p-2 pl-12 pr-12 rounded-full h-[64px] shadow-lg focus:outline-none"
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyPress={handleEnterKey}
                        disabled={isMessagesLoading && currentPage === 1}
                      />
                      <label className="absolute left-4 top-1/2 transform -translate-y-1/2 cursor-pointer">
                        <FileupLoadIcon />
                        <input type="file" className="hidden" />
                      </label>
                      <span
                        className={`absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer ${
                          !messageInput.trim() ? "opacity-50" : ""
                        }`}
                        onClick={postMessage}
                      >
                        <ArrowUpicon />
                      </span>
                    </div>
                  </div>

                  <p className="text-center text-[14px] text-[#475569] my-2 pb-4">
                    Bot can make mistakes{" "}
                    <Link to='/about' className="text-[#3C2998]">
                      Terms & Conditions
                    </Link>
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
