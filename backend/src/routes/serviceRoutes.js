const router = require("express").Router();
const Service = require("../models/Service");
const auth = require("../middleware/auth");

// Public: list services
router.get("/", async (_req, res) => {
  const services = await Service.find();
  res.json(services);
});

// Admin: create service
router.post("/", auth("admin"), async (req, res) => {
  const service = await Service.create(req.body);
  res.status(201).json(service);
});

// Admin: update
router.put("/:id", auth("admin"), async (req, res) => {
  const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  res.json(service);
});

// Admin: delete
router.delete("/:id", auth("admin"), async (req, res) => {
  await Service.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;
