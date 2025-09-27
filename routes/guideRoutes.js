import express from "express";
import { protect } from "../middleware/authMiddleware.js"; 
import { registerGuide, loginGuide, getGuide, updateGuide } from "../controllers/guideController.js";

import { uploadGuideFile } from "../middleware/uploadMiddleware.js";
const router = express.Router();

// Register guide with Aadhaar and profilePic upload
router.post("/register", uploadGuideFile.fields([
    { name: "aadhaarCard", maxCount: 1 },
    { name: "profilePic", maxCount: 1 }
]), registerGuide);

// Other endpoints
router.post("/login", loginGuide);
router.get("/:id", getGuide);
router.put("/:id", protect, updateGuide);

export default router;