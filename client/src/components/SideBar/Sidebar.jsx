import React, { useEffect, useState } from "react";
import Header from "./Header";
import SearchBar from "./SearchBar";
import ChatListItem from "./ChatListItem";

const Sidebar = ({
  chats,
  setChats,
  currentUserId,
  activeChatId,
  setActiveChatId,
  onlineUserIds,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter items dynamically based on the search query value
  const filteredChats = chats.filter((chat) => {
    const contact = chat.participants.find((p) => p._id !== currentUserId);
    return chat.isGroup
      ? chat.chatName?.toLowerCase().includes(searchQuery.toLowerCase())
      : contact?.displayName?.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="min-w-85 h-full flex flex-col bg-white dark:bg-[#111b21]">
      <Header setChats={setChats} setActiveChatId={setActiveChatId} />
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <div className="flex-1 overflow-y-auto custom-scrollbar text-white">
        {filteredChats.map((chat) => (
          <ChatListItem
            key={chat._id}
            chat={chat}
            currentUserId={currentUserId}
            isActive={chat._id === activeChatId}
            onClick={() => setActiveChatId(chat._id)}
            onlineUserIds={onlineUserIds}
          />
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
