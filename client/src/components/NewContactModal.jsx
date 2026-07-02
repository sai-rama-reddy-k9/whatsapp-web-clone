import React, { useEffect, useState } from "react";
import { MdClose } from "react-icons/md";
import axios from "axios"; // or your api file setup

const NewContactModal = ({ isOpen, onClose, onCreateChat, currentUserId }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const fetchAllUsers = async () => {
      setLoading(true);
      try {
        // Replace with your actual users fetch endpoint
        const response = await axios.get("http://localhost:5000/api/users");

        // Filter out the logged-in user so they can't start a chat with themselves
        const filtered = response.data.allUsers.filter(
          (u) => u._id !== currentUserId,
        );
        setUsers(filtered);
      } catch (err) {
        console.error("Failed to fetch registered users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllUsers();
  }, [isOpen, currentUserId]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-white dark:bg-[#222e35] rounded-lg shadow-xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="px-4 py-3 bg-[#008069] text-white flex items-center justify-between">
          <h3 className="font-medium text-lg">New Chat</h3>
          <button
            onClick={onClose}
            className="hover:bg-black/10 p-1 rounded-full transition-colors"
          >
            <MdClose className="text-2xl" />
          </button>
        </div>

        {/* User Directory List */}
        <div className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-[#2a3942] p-2">
          {loading ? (
            <div className="text-center py-6 text-gray-500 dark:text-[#8696a0] text-sm">
              Loading contacts...
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-6 text-gray-500 dark:text-[#8696a0] text-sm">
              No other users found.
            </div>
          ) : (
            users.map((user) => (
              <div
                key={user._id}
                onClick={() => {
                  onCreateChat(user._id);
                  onClose();
                }}
                className="flex items-center px-3 py-2.5 cursor-pointer hover:bg-[#f0f2f5] dark:hover:bg-[#2a3942] transition-colors rounded-md group"
              >
                <div className="w-10 h-10 rounded-full overflow-hidden mr-3 bg-gray-300 shrink-0">
                  <img
                    src={user.avatarUrl || "https://via.placeholder.com/150"}
                    alt={user.displayName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-normal text-gray-900 dark:text-[#e9edef] truncate group-hover:text-[#008069]">
                    {user.displayName || user.username}
                  </h4>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NewContactModal;
