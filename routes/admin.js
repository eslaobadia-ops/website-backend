import express from "express";
const router = express.Router();

router.post("/results/upload", (req, res) => {
  res.json({ message: "Result uploaded" });
});

export default router;
