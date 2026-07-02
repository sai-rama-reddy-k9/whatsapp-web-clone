const express = require("express");
const { accessChat, fetchChats } = require("../controllers/chatController");
const { verifyToken } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", verifyToken, accessChat);
router.get("/", verifyToken, fetchChats);

module.exports = router;
