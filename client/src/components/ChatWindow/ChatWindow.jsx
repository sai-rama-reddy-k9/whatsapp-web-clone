import React, { useState, useEffect } from "react";
import ChatHeader from "./ChatHeader";
import MessageArea from "./MessageArea";
import InputBar from "./InputBar";
import useSocket from "../../hooks/useSocket";

const ChatWindow = ({ currentUserId, activeChat, isOnline, setChats }) => {
  const [roomTyping, setRoomTyping] = useState(false);
  const { socket } = useSocket();

  // FIX: Move the useEffect hook ABOVE the early return statement
  useEffect(() => {
    if (!socket || !activeChat?._id) return;

    const chatId = activeChat._id;

    socket.emit("join_chat", chatId);

    const handleTyping = (incomingChatId) => {
      if (incomingChatId === chatId) setRoomTyping(true);
    };

    const handleStopTyping = (incomingChatId) => {
      if (incomingChatId === chatId) setRoomTyping(false);
    };

    socket.on("typing", handleTyping);
    socket.on("stop_typing", handleStopTyping);

    return () => {
      socket.off("typing", handleTyping);
      socket.off("stop_typing", handleStopTyping);
      setRoomTyping(false);
    };
  }, [socket, activeChat?._id]);

  // Early return is now safely below all hooks
  if (!activeChat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[#f8f9fa] dark:bg-[#222e35] select-none">
        <div className="text-center">
          <h1 className="text-3xl font-light text-[#41525d] dark:text-[#e9edef] mb-2">
            WhatsApp Web
          </h1>
          <p className="text-sm text-[#667781] dark:text-[#8696a0]">
            Send and receive messages without keeping your phone online.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] dark:bg-[#0b141a]">
      <ChatHeader
        activeChat={activeChat}
        isOnline={isOnline}
        isTyping={roomTyping}
      />
      <MessageArea
        activeChatId={activeChat._id}
        currentUserId={currentUserId}
      />
      <InputBar activeChatId={activeChat._id} setChats={setChats} />
    </div>
  );
};

export default ChatWindow;
