import express from "express";
import employee from "../module/UserModule.js";
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Home Page");
});
router.get("/alls", async (req, res) => {
  try {
    const users = await employee.find(); // 🔁 await जरूरी है
    res.json({ users });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

export default router;
