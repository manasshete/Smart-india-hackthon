// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import placeRoutes from "./routes/placeRoutes.js"; 
import authRoutes from "./routes/authRoutes.js";
import { protect } from "./middleware/authMiddleware.js";
import guideRoutes from './routes/guideRoutes.js';
import bookingRoutes from "./routes/bookingRoutes.js";




dotenv.config();
const app = express();
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3001',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use("/uploads", express.static("uploads"));


connectDB().then(() => console.log("DB init done")).catch(err => console.error(err));

// public test route
app.get("/", (req, res) => res.send("🚀 Simple Express Auth server alive"));
app.get("/test", (req, res) => res.send("Server working"));



// auth routes
app.use("/api/auth", authRoutes);
app.use("/api/places", placeRoutes);
app.use("/api/guides", guideRoutes);
app.use("/api/bookings", bookingRoutes);





// example protected route
app.get("/api/protected", protect, (req, res) => {
  res.json({ message: "You are authorized", user: req.user });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
