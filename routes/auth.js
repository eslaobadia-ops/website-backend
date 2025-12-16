import express from "express";
import jwt from "jsonwebtoken";
const router = express.Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "Esla Obadiah Offor" && password === "07032826809") {
    const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET);
    return res.json({ token, role: "admin" });
  }
  const token = jwt.sign({ role: "student" }, process.env.JWT_SECRET);
  res.json({ token, role: "student" });
});

export default router;
