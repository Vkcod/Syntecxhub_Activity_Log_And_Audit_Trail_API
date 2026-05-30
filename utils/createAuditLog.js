const AuditLog = require("../models/AuditLog");

const createAuditLog = async ({
  performedBy,
  action,
  description,
  resourceType,
  resourceId,
  ipAddress
}) => {
  try {
    await AuditLog.create({
      performedBy,
      action,
      description,
      resourceType,
      resourceId,
      ipAddress
    });
  } catch (error) {
    console.error("Audit log creation failed:", error.message);
  }
};

module.exports = createAuditLog;