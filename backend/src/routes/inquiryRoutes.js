const router = require("express").Router();
const Inquiry = require("../models/Inquiry");
const auth = require("../middleware/auth");

// Public: create inquiry (Contact form)
router.post("/", async (req, res) => {
  const inquiry = await Inquiry.create(req.body);
  res.status(201).json(inquiry);
});

// Admin: list all inquiries
router.get("/", auth("admin"), async (_req, res) => {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 });
  res.json(inquiries);
});

module.exports = router;
