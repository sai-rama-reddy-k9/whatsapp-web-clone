const User = require("../models/User");

const getAllUsers = async (req, res) => {
  try {
    const allUsers = await User.find();
    res.status(200).json({ message: "Success", allUsers });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro while fetching all Users." });
  }
};

module.exports = { getAllUsers };
