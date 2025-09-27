// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import placeRoutes from "./routes/placeRoutes.js"; 
import authRoutes from "./routes/authRoutes.js";
import { protect } from "./middleware/authMiddleware.js";
import guideRoutes from './routes/guideRoutes.js';



dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));


connectDB().then(() => console.log("DB init done")).catch(err => console.error(err));

// public test route
app.get("/", (req, res) => res.send("🚀 Simple Express Auth server alive"));
app.get("/test", (req, res) => res.send("Server working"));



// auth routes
app.use("/api/auth", authRoutes);
app.use("/api/places", placeRoutes);
app.use("/api/guide", guideRoutes);





// example protected route
app.get("/api/protected", protect, (req, res) => {
  res.json({ message: "You are authorized", user: req.user });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
