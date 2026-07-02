import React from "react";

const ChatListItem = ({
  chat,
  currentUserId,
  isActive,
  onClick,
  onlineUserIds,
}) => {
  // Determine the contact person details (the participant who is NOT the current logged in user)
  const contact =
    chat?.participants?.find((p) => p._id !== currentUserId) ||
    chat?.participants?.[0];


  const isUserOnline = contact?._id ? onlineUserIds.has(contact._id) : false;

  // Helper to safely format timestamp
  const formatTime = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };
  return (
    <div
      onClick={onClick}
      className={`h-18 flex items-center px-3 cursor-pointer border-b border-[#e9edef] dark:border-[#222e35] transition-colors select-none
        ${isActive ? "bg-[#f0f2f5] dark:bg-[#2a3942]" : "bg-white dark:bg-[#111b21] hover:bg-[#f5f6f6] dark:hover:bg-[#202c33]"}`}
    >
      {/* Contact Avatar */}
      <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 mr-3 relative">
        <img
          src={contact?.avatarUrl || "https://via.placeholder.com/150"}
          alt={contact?.chatName}
          className="w-full h-full object-cover"
        />
        {/* Simple green online indicator badge if user is connected */}
        {isUserOnline && (
          <div className="absolute bottom-0 right-0 w-3 h-3 transform translate-x-0.5 translate-y-0.5">
            {/* The pulsing radar ring */}
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#25d366] opacity-75 animate-ping" />
            {/* The solid center badge */}
            <span className="relative block w-3 h-3 bg-[#188640] border-2 border-white dark:border-[#111b21] rounded-full" />
          </div>
        )}
      </div>

      {/* Chat Details Info */}
      <div className="flex-1 flex flex-col justify-center min-w-0 pr-1">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-normal text-[#111b21] dark:text-[#e9edef] truncate">
            {chat?.isGroup ? chat?.chatName : contact?.displayName}
          </h2>
          <span className="text-xs text-[#667781] dark:text-[#8696a0] ml-2">
            {formatTime(chat?.lastMessage?.createdAt || chat?.updatedAt)}
          </span>
        </div>

        <div className="flex items-center justify-between mt-0.5">
          <p className="text-sm text-[#667781] dark:text-[#8696a0] truncate">
            {chat?.lastMessage ? (
              chat?.lastMessage?.content
            ) : (
              <i>No messages yet</i>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatListItem;
