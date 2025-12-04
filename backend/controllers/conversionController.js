import Conversion from "../models/ConversionModel.js";
import User from "../models/UserModel.js";

// Log a new conversion
export const logConversion = async (req, res) => {
  try {
    const { fromFormat, toFormat, fileName, outputFile } = req.body;

    const log = await Conversion.create({
      user: req.user._id,
      fromFormat,
      toFormat,
      fileName,
      outputFile,
    });

    res.status(201).json(log);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error logging conversion" });
  }
};

// Get all conversions (Admin)
export const getAllConversions = async (req, res) => {
  try {
    const logs = await Conversion.find()
      .populate("user", "name email") // populate user info
      .sort({ createdAt: -1 }); // newest first

    res.status(200).json(logs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error getting conversions" });
  }
};

// Get user's own conversions
export const getUserConversions = async (req, res) => {
  try {
    const logs = await Conversion.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(logs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error getting user conversions" });
  }
};

// Get dashboard stats (Admin)
export const getConversionsStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalConversions = await Conversion.countDocuments();

    // Optional: top 5 recent conversions
    const recentConversions = await Conversion.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("user", "name email");

    res.json({
      totalUsers,
      totalConversions,
      recentConversions,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to load stats" });
  }
};
