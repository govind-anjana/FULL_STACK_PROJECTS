import express from "express";
import User from "../module/Usermodule.js";
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Home Page");
});
router.get("/alldata",async (req,res)=>{
    const alldata=await User.find();
    // res.json(alldata)
    res.status(200).json({data:alldata})
})
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and Password are required" });
  }

  try {
    const existingUser = await User.findOne({ email });
    console.log(existingUser)
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const newUser = await User.create({ email, password });

    res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
