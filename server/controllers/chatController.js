//# Creating/getting rooms or direct chats
const Chat = require("../models/Chat");
// const User = require("../models/User");

// @desc    Access or Create a 1-on-1 Chat room
// @route   POST /api/chats
const accessChat = async (req, res) => {
  try {
    const { contactId } = req.body;
    const currentUserId = req.user.id || req.user._id;
    if (!contactId) {
      return res.status(400).json({ message: "Contact ID is required." });
    }
    const isChat = await Chat.findOne({
      isGroup: false,
      participants: { $all: [contactId, currentUserId], $size: 2 },
    }).populate(
      "participants",
      "displayName phoneNumber avatarUrl about isOnline",
    );
    if (isChat) {
      return res.status(200).json(isChat);
    }

    const chatData = {
      chatName: "sender",
      isGroup: false,
      participants: [contactId, currentUserId],
    };
    // console.log("Backend IDs:", { contactId, currentUserId });
    const createChat = await Chat.create(chatData);

    const fullChat = await Chat.findById(createChat._id).populate(
      "participants",
      "displayName phoneNumber avatarUrl about isOnline",
    );

    res.status(200).json(fullChat);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Internal Server Error while accessing chats." });
  }
};

// @desc    Get all chats for the current user (Sidebar List)
// @route   GET /api/chats
const fetchChats = async (req, res) => {
  try {
    const currentUserId = req.user.id || req.user._id;
    const chats = await Chat.find({
      participants: currentUserId,
    })
      .populate(
        "participants",
        "displayName phoneNumber avatarUrl about isOnline lastSeen",
      )
      .populate("lastMessage")
      .sort({ updatedAt: -1 });
    res.status(200).json(chats);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Internal Server Error while accessing chats." });
  }
};

module.exports = { accessChat, fetchChats };
