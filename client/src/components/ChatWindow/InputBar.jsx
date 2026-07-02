import React, { useState } from "react";
import { MdSentimentSatisfiedAlt, MdAttachFile, MdSend } from "react-icons/md";
import useSocket from "../../hooks/useSocket";
import { SendMsg } from "../../services/api"; // 1. Import the correct POST API

const InputBar = ({ activeChatId, setChats }) => {
  const [inputValue, setInputValue] = useState("");
  const { socket } = useSocket();

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);

    if (!socket || !activeChatId) return;
    socket.emit("typing", activeChatId);

    if (window.typingTimeout) clearTimeout(window.typingTimeout);
    window.typingTimeout = setTimeout(() => {
      socket.emit("stop_typing", activeChatId);
    }, 1500);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    if (window.typingTimeout) {
      clearTimeout(window.typingTimeout);
      if (socket && activeChatId) {
        socket.emit("stop_typing", activeChatId);
      }
    }

    try {
      // 2. FIX: Call SendMsg with the payload, NOT GetAllMessages
      const response = await SendMsg({
        chatId: activeChatId,
        content: inputValue,
      });
      const data = response.data; // This is the single, newly created message object

      // 3. Emit ONLY the new message payload via sockets
      if (socket) {
        socket.emit("new_message", data);
      }

      setChats((prevChats) =>
        prevChats.map((chat) => {
          if (chat._id === activeChatId) {
            return {
              ...chat,
              lastMessage: data,
              updatedAt: data.createdAt,
            };
          }
          return chat;
        }),
      );

      setInputValue("");
    } catch (error) {
      console.error("Failed sending message payload", error);
    }
  };

  return (
    <form
      onSubmit={handleSend}
      className="h-16 bg-[#f0f2f5] dark:bg-[#202c33] flex items-center px-4 py-2 shrink-0 border-l border-[#d1d7db] dark:border-[#374248]"
    >
      {/* ... keeping your JSX tray icons exact same ... */}
      <div className="flex-1">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Type a message"
          className="w-full h-10 rounded-lg bg-white dark:bg-[#2a3942] text-[#111b21] dark:text-[#e9edef] px-3 py-2 text-sm outline-none"
        />
      </div>
      <div className="ml-4 flex items-center text-[#54656f] dark:text-[#aebac1]">
        <button
          type="submit"
          className={`transition-colors ${inputValue.trim() ? "text-[#00a884]" : ""}`}
        >
          <MdSend className="text-2xl" />
        </button>
      </div>
    </form>
  );
};

export default InputBar;
