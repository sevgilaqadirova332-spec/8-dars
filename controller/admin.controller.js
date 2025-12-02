const { v4 } = require("uuid");
const { read_file, write_file } = require("../fs/file_manager");



const roleUpgrade = (req, res) => {
  try {
    const data = read_file("user.json");
    const { id } = req.body;
    const foundedUser = data.find((item) => item.id === id);

    if (!foundedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    data.forEach((element) => {
      if (element.id === id) {
        if (element.role === "admin") {
          return res.status(400).json({
            message: "the admin is already  admin",
          });
        }
        element.role = "admin";
      }
    });

    write_file("user.json", data);
    res.status(200).json({
      message: "user role is upgrade",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



const downgrade = (req, res) => {
  try {
    const data = read_file("user.json");
    const { id } = req.body;
    const foundedUser = data.find((user) => user.id === id);
    if (!foundedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    data.forEach((user) => {
      if (user.id === id) {
        if (user.role === "user") {
          return res.status(400).json({
            message: "the user is already a user",
          });
        }
        foundedUser.role = "user";
      }
    });

    write_file("user.json", data);
    res.status(200).json({
      message: "user role is downgrade",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



const getAllUser = (req, res) => {
  try {
    const data = read_file("user.json");
    res.status(200).json({ data });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  roleUpgrade,
  getAllUser,
  downgrade,
};