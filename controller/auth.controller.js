const { v4 } = require("uuid");
const { read_file, write_file } = require("../fs/file_manager");
const sendMessage = require("../utils/email-sender");
const bcrypt = require("bcryptjs")
const tokenGenerotor = require("../utils/token-generator");


const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "username, email, password are required",
      });
    }

    const data = read_file("user.json");
    const foundedEmail = data.find((user) => user.email === email);

    if (foundedEmail) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    const foundedUserName = data.find((user) => user.username === username);

    if (foundedUserName) {
      return res.status(409).json({
        message: "Username already exists",
      });
    }

    const hash = await bcrypt.hash(password, 14);

    const generatedCode = +Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join("")

    await sendMessage(email, generatedCode);

    data.push({
      id: v4(),
      role: "user",
      username,
      email,
      password: hash,
    });

    write_file("user.json", data);
    res.status(201).json({
      message: "registred ",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "email and password are required",
      });
    }

    const data = read_file("user.json");

    const foundedUser = data.find((data) => data.email === email);

    if (!foundedUser) {
      return res.status(404).json({
        message: "user not found",
      });
    }

    const decode = await bcrypt.compare(password, foundedUser.password);

    if (decode) {
        const payload = {
            id: foundedUser.id,
            email: foundedUser.email,
            role: foundedUser.role
        }
        const token = tokenGenerotor(payload)
        res.status(200).json({
            message: "Succes", token    
        })
    }else{
        return res.status(401).json({
            message: "Invalid password"
        })
    }
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
    register,
    login
}