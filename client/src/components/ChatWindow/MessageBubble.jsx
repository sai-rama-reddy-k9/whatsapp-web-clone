import React from "react";

const MessageBubble = ({ text, isSentByMe, time }) => {
  return (
    <div
      className={`flex w-full ${isSentByMe ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[65%] rounded-lg px-3 py-1.5 shadow-sm text-sm relative flex flex-col min-w-20
          ${
            isSentByMe
              ? "bg-[#d9fdd3] dark:bg-[#005c4b] text-[#111b21] dark:text-[#e9edef] rounded-tr-none"
              : "bg-white dark:bg-[#202c33] text-[#111b21] dark:text-[#e9edef] rounded-tl-none"
          }`}
      >
        {/* Message Content */}
        <p className="pr-12 wrap-break-words whitespace-pre-wrap">{text}</p>

        {/* Timestamp */}
        <span className="absolute bottom-1 right-2 text-[10px] text-[#667781] dark:text-[#8696a0] select-none">
          {time}
        </span>
      </div>
    </div>
  );
};

export default MessageBubble;
