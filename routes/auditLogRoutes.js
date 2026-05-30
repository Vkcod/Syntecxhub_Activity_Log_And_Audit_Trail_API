const express = require("express");
const {
  getAuditLogs,
  getAuditLogById
} = require("../controllers/auditLogController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", protect, adminOnly, getAuditLogs);
router.get("/:id", protect, adminOnly, getAuditLogById);

module.exports = router;