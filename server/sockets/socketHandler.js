const onlineUsers = new Map();

const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log(`Connected to socket.io: ${socket.id}`);

    socket.on("setup", (userData) => {
      if (!userData || (!userData.id && !userData._id)) return;
      const userId = userData.id || userData._id;
      socket.userId = userId;
      socket.join(userId);
      onlineUsers.set(userId, socket.id);
      console.log(`User ${userId} logged online.`);
      io.emit("user_status_changed", { userId, isOnline: true });
      socket.emit("online_users", Array.from(onlineUsers.keys()));
    });

    socket.on("join_chat", (chatId) => {
      socket.join(chatId);
      console.log(`User joined chat room : ${chatId}`);
    });

    socket.on("typing", (chatId) => {
      socket.to(chatId).emit("typing", chatId);
    });

    socket.on("stop_typing", (chatId) => {
      socket.to(chatId).emit("stop_typing", chatId);
    });

socket.on("new_message", (payload) => {
  // 1. Handle cases where frontend nests it inside { message: ... }
  const newMessageReceived = payload.message || payload;

  console.log("Processing message:", newMessageReceived);

  // 2. Safely extract the Chat ID
  const chatId = newMessageReceived.chatId?._id || newMessageReceived.chatId;

  if (!chatId) {
    return console.log("Chat ID not defined on the incoming message.");
  }

  // 3. Broadcast to everyone in the room except the sender
  // Make sure you send back the format the frontend expects (nested or unnested)
  socket.to(chatId.toString()).emit("message_received", payload);
});

    socket.on("disconnect", () => {
      console.log(`Disconnected from socket.io: ${socket.id}`);
      if (socket.userId) {
        onlineUsers.delete(socket.userId);
        io.emit("user_status_changed", {
          userId: socket.userId,
          isOnline: false,
          lastSeen: new Date(),
        });
      }
    });
  });
};

module.exports = socketHandler;
