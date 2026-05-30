const User = require("../models/User");
const createAuditLog = require("../utils/createAuditLog");

// Get logged-in user profile
const getMyProfile = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      user: req.user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// Update logged-in user profile
const updateMyProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        name,
        email
      },
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    await createAuditLog({
      performedBy: req.user._id,
      action: "USER_UPDATE",
      description: `${req.user.email} updated their profile`,
      resourceType: "User",
      resourceId: req.user._id,
      ipAddress: req.ip
    });

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// Delete logged-in user profile
const deleteMyProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const userEmail = req.user.email;

    await User.findByIdAndDelete(userId);

    await createAuditLog({
      performedBy: userId,
      action: "USER_DELETE",
      description: `${userEmail} deleted their own account`,
      resourceType: "User",
      resourceId: userId,
      ipAddress: req.ip
    });

    res.status(200).json({
      success: true,
      message: "Account deleted successfully"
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
  getMyProfile,
  updateMyProfile,
  deleteMyProfile
};