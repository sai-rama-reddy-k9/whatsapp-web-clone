import React, { useEffect, useState } from "react";
import Sidebar from "../components/SideBar/Sidebar";
import ChatWindow from "../components/ChatWindow/ChatWindow";
import { GetAllChats } from "../services/api";
import useAuth from "../hooks/useAuth";
import useSocket from "../hooks/useSocket";

const Home = () => {
  const [activeChatId, setActiveChatId] = useState(null);
  const [chats, setChats] = useState([]);

  const [onlineUserIds, setOnlineUserIds] = useState(new Set());

  const { user } = useAuth();
  const currentUserId = user?.id || user?._id;

  const { socket } = useSocket();

  useEffect(() => {
    const helper = async () => {
      try {
        const allChats = await GetAllChats();
        setChats(allChats.data);
      } catch (error) {
        console.error("Failed to load conversation history:", error);
      }
    };
    if (currentUserId) helper();
  }, [currentUserId]);

  useEffect(() => {
    if (!socket) return;

    socket.on("online_users", (userIds) => {
      setOnlineUserIds(new Set(userIds));
    });

    socket.on("user_status_changed", ({ userId, isOnline }) => {
      setOnlineUserIds((prev) => {
        const next = new Set(prev);
        isOnline ? next.add(userId) : next.delete(userId);
        return next;
      });
    });

    socket.on("message_received", (payload) => {
      const newMessage = payload.message || payload;
      const incomingChatId = newMessage.chatId?._id || newMessage.chatId;

      setChats((prevChats) =>
        prevChats.map((chat) => {
          if (chat._id === incomingChatId) {
            return {
              ...chat,
              lastMessage: newMessage,
              updatedAt: newMessage.createdAt, // Updates time sorting anchor
            };
          }
          return chat;
        }),
      );
    });

    return () => {
      socket.off("online_users");
      socket.off("user_status_changed");
      socket.off("message_received");
    };
  }, [socket]);

  const activeChat = chats.find((chat) => chat._id === activeChatId);

  const activeContact = activeChat?.participants?.find(
    (p) => p._id !== currentUserId,
  );
  const isCurrentContactOnline = activeContact
    ? onlineUserIds.has(activeContact._id)
    : false;

  return (
    <div>
      <div className="h-screen w-screen flex overflow-hidden bg-[#f0f2f5] dark:bg-[#111b21]">
        <div className="w-[30%]">
          <Sidebar
            chats={chats}
            setChats={setChats}
            currentUserId={currentUserId}
            activeChatId={activeChatId}
            setActiveChatId={setActiveChatId}
            onlineUserIds={onlineUserIds}
          />
        </div>
        <div className="w-[70%]">
          <ChatWindow
            currentUserId={currentUserId}
            activeChat={activeChat}
            isOnline={isCurrentContactOnline}
            setChats={setChats}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
