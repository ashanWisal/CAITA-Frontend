import { Header } from "@components/Header";
import { ArrowUpicon, FileupLoadIcon, LockIcon } from "@svg";
import { useState } from "react";

const chats = [
  {
    date: "14 March, 2025",
    messages: [
      { title: "Press Release of 2024", highlighted: true },
      { title: "New Release of Last Ev..." },
    ],
  },
  {
    date: "13 March, 2025",
    messages: [
      { title: "Yesterday Event Camp" },
      { title: "The Script of the Follo..." },
      { title: "Earning Script" },
      { title: "Script of the press con..." },
      { title: "Yesterday Event Camp" },
    ],
  },
  {
    date: "12 March, 2025",
    messages: [
      { title: "The Script of the Follo..." },
      { title: "Earning Script" },
    ],
  },
  {
    date: "11 March, 2025",
    messages: [{ title: "Script of the press con..." }],
  },
];

const newMessages = [
  {
    text: "I've been feeling really overwhelmed lately. Everything seems too much to handle.",
    sender: "user",
  },
  {
    text: "I'm here to support you. It sounds like you're experiencing a lot of stress. Can you tell me what’s been weighing on your mind the most?",
    sender: "bot",
  },
  {
    text: "Work stress, family pressure... I feel like I can't keep up with everything.",
    sender: "user",
  },
  {
    text: "That sounds really tough. When you feel overwhelmed, have you tried any coping strategies that helped in the past?",
    sender: "bot",
  },
  {
    text: "Not really. I usually just bottle it up until I break down.",
    sender: "user",
  },
  {
    text: "I understand. Bottling up emotions can be exhausting. Would you like to try a simple grounding exercise to help you feel more in control?",
    sender: "bot",
  },
];

const ChatUI = () => {
  const [activeChat, setActiveChat] = useState<string | null>(null);
  return (
    <>
      <div className="bg-white p-4 px-5">
        <Header isSearchBar={false} title={"CAITA Chat"} />
      </div>

      <div className="flex flex-col lg:flex-row h-screen">
        {/* Sidebar: Chat List */}
        <div className="w-full lg:w-[20%] bg-white p-4 border-r border-l border-[#F1F1F4] overflow-y-auto">
          <h2 className="text-lg font-semibold border-t border-b border-[#F1F1F4] py-2 px-3">
            Chats
          </h2>
          {chats.map((section, index) => (
            <div key={index} className="mb-4">
              <h3 className="text-[14px] text-[#111827] font-medium mb-3">
                {section?.date}
              </h3>
              {section?.messages?.map((chat, idx) => {
                const chatId = `${index}-${idx}`;

                return (
                  <div
                    key={idx}
                    className={`p-2 rounded-lg cursor-pointer truncate ${
                      activeChat === chatId
                        ? "bg-[linear-gradient(124deg,rgba(106,13,173,0.1)_0%,rgba(178,34,34,0.1)_100%)] text-[#B22222]"
                        : "hover:bg-gray-100"
                    }`}
                    onClick={() => setActiveChat(chatId)}
                  >
                    {chat?.title}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Chat Window */}
        <div className="flex flex-col flex-1 bg-gray-50 w-full lg:w-[60%]">
          <div className="flex gap-3 bg-[#F7F6FB] rounded-lg p-4 ">
            <p>
              <LockIcon />
            </p>
            <p className="text-[#3C2998] font-normal text-[14px]">
              All messages are end-to-end encrypted for your privacy. Only crisis summaries may be shared with your clinician for safety.
            </p>
          </div>

          <div className="px-4">
            <div className="bg-white mt-5 px-4 sm:px-8 lg:px-16 rounded-xl ">
              {newMessages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message?.sender === "user" ? "justify-end" : "justify-left"}`}
                >
                  <p
                    className={`text-[#141B34] font-normal text-[12px] md:text-[16px] rounded-xl p-6 mt-7 ${
                      message?.sender === "user"
                        ? "bg-[#3C29980A] w-[42%]"
                        : "bg-[#FFFCFC] w-[56%]"
                    }`}
                  >
                    {message?.text}
                  </p>
                </div>
              ))}

              <div className="p-3 flex items-center mt-16">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Message..."
                    className="w-full p-2 pl-12 pr-12 rounded-full h-[64px] shadow-lg focus:outline-none"
                  />
                  <label className="absolute left-4 top-1/2 transform -translate-y-1/2 cursor-pointer">
                    <FileupLoadIcon />
                    <input type="file" className="hidden" />
                  </label>
                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer">
                    <ArrowUpicon />
                  </span>
                </div>
              </div>

              <p className="text-center text-[14px] text-[#475569] mt-2 pb-16">
                Bot can make mistakes <a href="#">Terms & Conditions</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatUI;
