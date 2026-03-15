import express from "express";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import { json } from "node:stream/consumers";

dotenv.config();
connectDB();
const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`AUTH SERVİCE RUNNİNG ON ${PORT}`);
});
