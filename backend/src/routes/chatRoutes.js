const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const ChatMessage = require("../models/ChatMessage");

router.post("/send", authMiddleware, async (req, res) => {
  try {
    const { to, text } = req.body;
    const message = await ChatMessage.create({
      from: req.user.id,
      to,
      text,
    });
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: "Error sending message" });
  }
});

router.get("/:otherId", authMiddleware, async (req, res) => {
  try {
    const otherId = req.params.otherId;

    const messages = await ChatMessage.find({
      $or: [
        { from: req.user.id, to: otherId },
        { from: otherId, to: req.user.id },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Error loading chat" });
  }
});

module.exports = router;
