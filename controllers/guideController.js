import Guide from '../models/guide.js';
import bcrypt from 'bcryptjs';
import generateToken from '../utils/generateToken.js';

export const registerGuide = async (req, res) => {
    try {
        const { name, email, password, phone, languages, location, experience, placesCovered } = req.body;

        // 1. Input Validation
        if (!name || !email || !password || !phone) {
            return res.status(400).json({ message: "Please provide all required fields." });
        }

        const existingGuide = await Guide.findOne({ email });
        if (existingGuide) {
            return res.status(400).json({ message: "Guide with this email already exists." });
        }

        // 2. Robust File Handling
        if (!req.files || !req.files['aadhaarCard'] || req.files['aadhaarCard'].length === 0) {
            return res.status(400).json({ message: "Aadhaar card file is required." });
        }
        
        const aadhaarCard = req.files['aadhaarCard'][0].path;
        const profilePic = req.files['profilePic'] ? req.files['profilePic'][0].path : null;

        const hashedPassword = await bcrypt.hash(password, 10);

        const newGuide = new Guide({ 
            name, email, password: hashedPassword, phone, languages, location, experience, placesCovered, aadhaarCard, profilePic
        });

        const savedGuide = await newGuide.save();

        // 3. Generate Token for immediate login
        const token = generateToken(savedGuide._id);

        res.status(201).json({
            message: "Guide registered successfully",
            token: token,
            guide: {
                id: savedGuide._id,
                name: savedGuide.name,
                email: savedGuide.email
            }
        });
        
    } catch (err) {
        // 4. Log the full error on the server for debugging
        console.error("Error in registerGuide:", err);
        res.status(500).json({ error: "An error occurred during registration." });
    }
};

export const loginGuide = async (req, res) => {
    try {
        const { email, password } = req.body; 

        // 1. Input Validation
        if (!email || !password) {
            return res.status(400).json({ message: "Please provide both email and password." });
        }

        // 2. Check if Guide exists
        const guide = await Guide.findOne({ email });
        if (!guide) {
            return res.status(401).json({ message: "Invalid email or password." });
        }

        // 3. Check Password
        const isMatch = await bcrypt.compare(password, guide.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password." });
        }

        // 4. Generate Token
        const token = generateToken(guide._id);

        res.status(200).json({
            message: "Login successful",
            token: token,
            guide: {
                id: guide._id,
                name: guide.name,
                email: guide.email
            }
        });

    } catch (err) {
        console.error("Error in loginGuide:", err);
        res.status(500).json({ error: "An error occurred during login." });
    }
};

export const getGuide = async (req, res) => {
    try {
        const guide = await Guide.findById(req.params.id).select('-password -aadhaarCard'); // Exclude sensitive info
        if (!guide) {
            return res.status(404).json({ message: "Guide not found." });
        }
        res.status(200).json(guide);
    } catch (err) {
        console.error("Error in getGuide:", err);
        res.status(500).json({ error: "An error occurred while fetching the guide." });
    }
};
export const updateGuide = async (req, res) => {
    try {
        const guideId = req.params.id;
        const updates = req.body;

        // Validate updates
        if (!updates || Object.keys(updates).length === 0) {
            return res.status(400).json({ message: "No valid fields provided for update." });
        }

        const updatedGuide = await Guide.findByIdAndUpdate(guideId, updates, { new: true });
        if (!updatedGuide) {
            return res.status(404).json({ message: "Guide not found." });
        }

        res.status(200).json({
            message: "Guide updated successfully.",
            guide: {
                id: updatedGuide._id,
                name: updatedGuide.name,
                email: updatedGuide.email
            }
        });
    } catch (err) {
        console.error("Error in updateGuide:", err);
        res.status(500).json({ error: "An error occurred while updating the guide." });
    }
};
