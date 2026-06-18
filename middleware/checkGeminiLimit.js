const User = require("../models/user");

const checkGeminiLimit = async (req, res, next) => {
  try {

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.geminiRequests >= 20) {
      return res.status(429).json({
        success: false,
        message: "Daily AI limit reached",
      });
    }

    next();

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = checkGeminiLimit;