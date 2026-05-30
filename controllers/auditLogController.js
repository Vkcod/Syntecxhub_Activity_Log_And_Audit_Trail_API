const AuditLog = require("../models/AuditLog");

// Get audit logs with filters
const getAuditLogs = async (req, res) => {
  try {
    const { user, action, startDate, endDate } = req.query;

    const filter = {};

    if (user) {
      filter.performedBy = user;
    }

    if (action) {
      filter.action = action;
    }

    if (startDate || endDate) {
      filter.createdAt = {};

      if (startDate) {
        filter.createdAt.$gte = new Date(startDate);
      }

      if (endDate) {
        filter.createdAt.$lte = new Date(endDate);
      }
    }

    const logs = await AuditLog.find(filter)
      .populate("performedBy", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: logs.length,
      logs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// Get single audit log by ID
const getAuditLogById = async (req, res) => {
  try {
    const log = await AuditLog.findById(req.params.id).populate(
      "performedBy",
      "name email role"
    );

    if (!log) {
      return res.status(404).json({
        success: false,
        message: "Audit log not found"
      });
    }

    res.status(200).json({
      success: true,
      log
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

module.exports = {
  getAuditLogs,
  getAuditLogById
};