const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
  {
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    action: {
      type: String,
      required: true,
      enum: [
        "USER_LOGIN",
        "USER_UPDATE",
        "USER_DELETE",
        "USER_BLOCK",
        "USER_UNBLOCK",
        "USER_PROMOTE",
        "USER_DEMOTE"
      ]
    },

    description: {
      type: String,
      required: true
    },

    resourceType: {
      type: String,
      default: "User"
    },

    resourceId: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: "resourceType"
    },

    ipAddress: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("AuditLog", auditLogSchema);