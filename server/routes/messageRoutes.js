const express = require("express");
const router = express.Router();
const { sendMessage, allMessages } = require("../controllers/messageController");
const { verifyToken } = require("../middlewares/authMiddleware");

router.post("/", verifyToken, sendMessage);
router.get("/:chatId", verifyToken, allMessages);

module.exports = router;
