import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import studentRoutes from "./routes/student.js";
import adminRoutes from "./routes/admin.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/student", studentRoutes);
app.use("/admin", adminRoutes);

app.get("/", (req, res) => {
  res.json({ status: "Jaycrest Backend Running" });
});

app.listen(process.env.PORT, () =>
  console.log("Backend running on port", process.env.PORT)
);
