const express = require("express");
const {
  getMyProfile,
  updateMyProfile,
  deleteMyProfile
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/profile", protect, getMyProfile);
router.patch("/profile", protect, updateMyProfile);
router.delete("/profile", protect, deleteMyProfile);

module.exports = router;