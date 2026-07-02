import React, { useState } from "react";
import { BiSearch, BiFilter } from "react-icons/bi";

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="h-14 bg-white dark:bg-[#111b21] flex items-center px-3 py-2 space-x-2 border-b border-[#e9edef] dark:border-[#222e35]">
      {/* Input Container */}
      <div className="flex-1 bg-[#f0f2f5] dark:bg-[#202c33] flex items-center rounded-lg px-3 py-2 space-x-3">
        <BiSearch className="text-[#667781] dark:text-[#aebac1] text-xl shrink-0" />
        <input
          type="text"
          placeholder="Search or start new chat"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-sm text-[#3b4a54] dark:text-[#e9edef] placeholder-[#667781] dark:placeholder-[#8696a0] focus:outline-none"
        />
      </div>

      {/* Filter Icon */}
      <button className="text-[#54656f] dark:text-[#aebac1] p-1 hover:bg-[#f0f2f5] dark:hover:bg-[#202c33] rounded-full transition-colors">
        <BiFilter className="text-xl" title="Unread chats filter" />
      </button>
    </div>
  );
};

export default SearchBar;

