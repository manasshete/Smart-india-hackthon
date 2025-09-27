import mongoose from "mongoose";

const guideSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    languages: [String],
    location: { type: String, required: true },
    placesCovered: [
        { type: mongoose.Schema.Types.ObjectId, ref: "Place", required: true }
    ],
    experience: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    profilePic: { type: String },
    
    // Aadhaar card upload (file path or URL)
    aadhaarCard: { type: String, required: true },

    verified: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Guide", guideSchema);
