const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  date: { type: Date, required: true },
  batchNumber: { type: Number, required: true },
  dayNumber: { type: Number, required: true }, // 1–7
  topic: { type: String, required: true },
  month: { type: Number, required: true }, // 0–11
  year: { type: Number, required: true }
});

module.exports = mongoose.model("Slot", slotSchema);
