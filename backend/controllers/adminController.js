import User from "../models/UserModel.js";

export const getAllUsersForAdmin = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "User Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};


