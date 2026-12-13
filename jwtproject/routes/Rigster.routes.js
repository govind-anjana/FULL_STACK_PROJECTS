import express from "express";
import employee from "../module/UserModule.js";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
const router = express.Router();

dotenv.config();

router.get("/", (req, res) => {
  res.send("Home page");
});
router.post("/student/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existUser = await employee.findOne({ $or: [{ name }, { email }] });

    if (existUser)
      return res
        .status(400)
        .json({ message: "User name and Email already exist" });

    const hashPassowrd = await bcrypt.hash(password, 10);
    const user = new employee({ name, email, password: hashPassowrd });
    const saveUser = await user.save();

    console.log(saveUser);
    if (saveUser) return res.status(200).json({ message: "data save" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/student/login", async (req, res) => {
  const { name, password } = req.body;
  try {
    const user = await employee.findOne({ name });
    console.log(user);
    if (!user) {
      return res.status(404).json({ message: "User Not Found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { userId: user._id, username: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
