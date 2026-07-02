const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const chatRoutes = require("./routes/chatRoutes");
const messageRoutes = require("./routes/messageRoutes");
const userRoutes = require("./routes/userRoutes");

const http = require("http");
const { Server } = require("socket.io");
const socketHandler = require("./sockets/socketHandler");

dotenv.config();
const port = process.env.PORT || 5000;

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Your frontend Vite dev server URL
    methods: ["GET", "POST"],
  },
});
socketHandler(io);

connectDB();

app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/message", messageRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Blog Backend System Running smoothly... 🚀");
});

server.listen(port, () => {
  console.log(`Server is roaring on port ${port} 🔥`);
});
