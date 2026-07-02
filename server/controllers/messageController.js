// # Saving and retrieving messages
const Message = require("../models/Message");
const Chat = require("../models/Chat");

const sendMessage = async (req, res) => {
  try {
    const { chatId, content } = req.body;
    const sender = req.user.id || req.user._id;
    if (!content || !chatId) {
      return res
        .status(400)
        .json({ message: "Content and Chat ID are required." });
    }
    const message = new Message({
      chatId,
      sender,
      content,
    });

    await message.save();
    await Chat.findByIdAndUpdate(chatId, { lastMessage: message._id });
    await message.populate([
      { path: "chatId", select: "lastMessage" },
      { path: "sender", select: "displayName avatarUrl isOnline lastSeen" },
    ]);

    res.status(200).json({ message: "New Message Sent Success.", message });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Internal Server Error while sending Message." });
  }
};

const allMessages = async (req, res) => {
  try {
    const chatId = req.params.chatId;
    const messages = await Message.find({ chatId: chatId })
      .populate("sender", "displayName phoneNumber avatarUrl isOnline lastSeen")
      .populate("chatId")
      .sort({ updatedAt: -1 });

    res.status(200).json(messages);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Internal Server Error while getting all messages." });
  }
};

module.exports = { sendMessage, allMessages };
