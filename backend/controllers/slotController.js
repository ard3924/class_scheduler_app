const Slot = require("../models/Slot");

exports.createSlots = async (req, res) => {
  const slots = req.body.slots;
  const userId = req.user;

  const formattedSlots = slots.map(slot => ({
    ...slot,
    userId
  }));

  await Slot.insertMany(formattedSlots);
  res.status(201).json({ message: "Slots saved" });
};

exports.getUserSlots = async (req, res) => {
  const slots = await Slot.find({ userId: req.user });
  res.json(slots);
};

exports.deleteSlot = async (req, res) => {
  await Slot.findByIdAndDelete(req.params.id);
  res.json({ message: "Slot deleted" });
};
