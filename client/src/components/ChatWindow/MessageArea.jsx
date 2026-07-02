import React, { useEffect, useState } from "react";
import MessageBubble from "./MessageBubble";
import useSocket from "../../hooks/useSocket";
import { GetAllMessages } from "../../services/api";
const MessageArea = ({ activeChatId, currentUserId }) => {
  const [messages, setMessages] = useState([]); // Defaulted to an array
  const { socket } = useSocket();

  useEffect(() => {
    if (!activeChatId) return;

    const fetchMessages = async () => {
      try {
        const response = await GetAllMessages(activeChatId);
        const data = response.data;
        setMessages(data.messages);
      } catch (error) {
        console.error("Could not fetch messages", error);
        setMessages([]); // fallback on error
      }
    };

    fetchMessages();
  }, [activeChatId]);

useEffect(() => {
  if (!socket) return;

  const handleIncomingMessage = (payload) => {
    // 1. Backend is sending a flat object based on logs, so payload is the message
    const newMessage = payload.message || payload;

    // 2. Extract chat ID safely whether backend sent it as 'chatId' or 'chat'
    const incomingChatId =
      newMessage.chatId?._id ||
      newMessage.chatId ||
      newMessage.chat?._id ||
      newMessage.chat;

    console.log(
      "Frontend received message for room:",
      incomingChatId,
      "Active room is:",
      activeChatId,
    );

    // 3. String comparison check
    if (
      incomingChatId &&
      incomingChatId.toString() === activeChatId.toString()
    ) {
      setMessages((prevMessages) => {
        // Prevent duplicate keys if the user sent it and it echoes back
        if (prevMessages.some((msg) => msg._id === newMessage._id)) {
          return prevMessages;
        }
        return [...prevMessages, newMessage];
      });
    }
  };

  socket.on("message_received", handleIncomingMessage);

  return () => {
    socket.off("message_received", handleIncomingMessage);
  };
}, [socket, activeChatId]);

  useEffect(() => {
    if (socket && activeChatId) {
      socket.emit("join_chat", activeChatId); // Or whatever your backend join event is named
    }
  }, [socket, activeChatId]);
  return (
    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2 bg-[radial-gradient(#d1d7db_1px,transparent_1px)] dark:bg-[radial-gradient(#222e35_1px,transparent_1px)] bg-size-[16px_16px]">
      {/* 3. DEFENSIVE CODING: Optional chaining and array check ensures it never crashes */}
      {Array.isArray(messages) &&
        messages.map((msg) => {
          const senderId = msg.sender?._id || msg.sender;
          return (
            <MessageBubble
              key={msg._id}
              text={msg.content}
              isSentByMe={senderId === currentUserId}
              time={new Date(msg.createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            />
          );
        })}
    </div>
  );
};

export default MessageArea;
