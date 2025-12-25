const express = require("express");
const Contact = require("../models/Contact");

const router = express.Router();

// POST /api/contact
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ success: false, message: "Name, email, message required" });
    }

    await Contact.create({ name, email, subject, message });

    res.json({ success: true, message: "Message received" });
  } catch (err) {
    console.error("Contact save error:", err.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
