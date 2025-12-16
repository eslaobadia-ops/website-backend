import express from "express";
const router = express.Router();

router.get("/results", (req, res) => {
  res.json([{ subject: "Math", score: 78 }]);
});

router.get("/fees", (req, res) => {
  res.json({ amount: 150000, bank: "OPay - 7031519162" });
});

export default router;
