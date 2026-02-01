const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  createSlots,
  getUserSlots,
  deleteSlot
} = require("../controllers/slotController");

router.post("/", auth, createSlots);
router.get("/", auth, getUserSlots);
router.delete("/:id", auth, deleteSlot);

module.exports = router;
