import React, { useContext, useState } from "react";
import { MdDonutLarge, MdChat, MdMoreVert } from "react-icons/md";
import image from "../../assets/wapp.jpg";
import useAuth from "../../hooks/useAuth";
import { AccessChat } from "../../services/api";
import NewContactModal from "../NewContactModal";

const Header = ({ setActiveChatId, setChats }) => {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // CHANGED: Accept the targetUserId parameter sent from the modal on click!
  const handleCreateChat = async (targetUserId) => {
    try {
      if (!targetUserId) return; // Guard clause

      // Hit the API with the selected user ID dynamically
      const response = await AccessChat(targetUserId);
      const chatData = response.data;

      setActiveChatId(chatData.id || chatData._id);
      setChats((prev) => {
        const exists = prev.find((c) => c._id === chatData._id);
        if (exists) return prev;
        return [chatData, ...prev];
      });
    } catch (error) {
      console.error("Error establishing conversation:", error);
    }
  };

  return (
    <div className="h-16 bg-[#eae6df] dark:bg-[#202c33] flex items-center justify-between px-4 border-r border-[#d1d7db] dark:border-[#374248]">
      {/* User Profile Avatar */}
      <div className="w-10 h-10 rounded-full overflow-hidden cursor-pointer">
        <img
          src={user?.avatarUrl || image}
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>
      <h1 className="text-white font-bold text-xl w-1/2 ">
        {user?.displayName || "WhatsApp"}
      </h1>

      {/* Action Icons */}
      <div className="flex items-center space-x-6 text-[#54656f] dark:text-[#aebac1]">
        <button className="hover:text-black dark:hover:text-white transition-colors">
          <MdDonutLarge className="text-2xl" title="Status" />
        </button>
        <button
          className="hover:text-black dark:hover:text-white transition-colors"
          onClick={() => setIsModalOpen(true)}
        >
          <MdChat className="text-2xl" title="New Chat" />
        </button>

        {/* The Overlay Injection */}
        <NewContactModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCreateChat={handleCreateChat}
          currentUserId={user?.id || user?._id}
        />

        <button className="hover:text-black dark:hover:text-white transition-colors">
          <MdMoreVert className="text-2xl" title="Menu" />
        </button>
      </div>
    </div>
  );
};

export default Header;
