import React from "react";
import { MdSearch, MdMoreVert } from "react-icons/md";
import useAuth from "../../hooks/useAuth";

const ChatHeader = ({ activeChat, isOnline, isTyping }) => {
  const { user } = useAuth();
  const contactName = "John Doe";
  const avatarUrl = "https://via.placeholder.com/150";
  const currentUserId = user.id || user._id;
  const contact = activeChat.participants.find((p) => p._id !== currentUserId);

  return (
    <div className="h-16 bg-[#f0f2f5] dark:bg-[#202c33] flex items-center justify-between px-4 border-l border-[#d1d7db] dark:border-[#374248] shrink-0 select-none">
      {/* Left side: Avatar & Info */}
      <div className="flex items-center cursor-pointer">
        <div className="w-10 h-10 rounded-full overflow-hidden mr-3 bg-gray-400">
          <img
            src={contact?.avatarUrl || avatarUrl}
            alt={contactName}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-base text-[#111b21] dark:text-[#e9edef] font-normal leading-tight">
            {contact?.displayName || contactName}
          </span>
          <span className="text-xs text-[#667781] dark:text-[#8696a0]">
            {isTyping ? "typing..." : isOnline ? "online" : "offline"}
          </span>
        </div>
      </div>

      {/* Right side: Actions */}
      <div className="flex items-center space-x-6 text-[#54656f] dark:text-[#aebac1]">
        <button className="hover:text-black dark:hover:text-white transition-colors">
          <MdSearch className="text-2xl" />
        </button>
        <button className="hover:text-black dark:hover:text-white transition-colors">
          <MdMoreVert className="text-2xl" />
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;
