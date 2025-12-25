const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    shortDescription: { type: String, required: true },
    description: { type: String },
    icon: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);
