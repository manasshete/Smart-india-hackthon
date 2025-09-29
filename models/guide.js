import mongoose from "mongoose";

const guideSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true,
        trim: true
    },
    email: { 
        type: String, 
        required: true, 
        unique: true,
        lowercase: true
    },
    password: { 
        type: String, 
        required: true 
    },
    phone: { 
        type: String, 
        required: true 
    },
    
    // ADD: Aadhaar number field for validation
    aadhaarNumber: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: function(v) {
                return /^\d{12}$/.test(v);
            },
            message: 'Aadhaar number must be 12 digits'
        }
    },
    
    // ADD: Address field
    address: {
        type: String,
        required: true
    },
    
    languages: [String],
    location: { 
        type: String, 
        required: true 
    },
    placesCovered: [
        { type: mongoose.Schema.Types.ObjectId, ref: "Place" }
    ],
    experience: { 
        type: Number, 
        default: 0 
    },
    rating: { 
        type: Number, 
        default: 0 
    },
    
    // UPDATED: More descriptive field name
    profileImage: { 
        type: String,
        required: true  // Make required since we're uploading it
    },
    
    // Aadhaar card upload (file path)
    aadhaarCard: { 
        type: String, 
        required: true 
    },
    
    // ADD: Optional guide certificate/document
    guideDocument: {
        type: String  // Optional additional document
    },
    
    // ADD: Bio/description field
    bio: {
        type: String,
        maxlength: 500
    },
    
    // ADD: Specialties array
    specialties: [String],
    
    // ADD: File metadata for better tracking
    documents: {
        profileImage: {
            filename: String,
            originalname: String,
            size: Number
        },
        aadhaarCard: {
            filename: String,
            originalname: String,
            size: Number
        },
        guideDocument: {
            filename: String,
            originalname: String,
            size: Number
        }
    },
    
    // ENHANCED: More detailed verification status
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    
    verified: { 
        type: Boolean, 
        default: false 
    },
    
    // ADD: Verification timestamps
    verifiedAt: {
        type: Date
    },
    
    verifiedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin'  // Reference to admin who verified
    }
    
}, { timestamps: true });

// Indexes for better performance
guideSchema.index({ email: 1 });
guideSchema.index({ aadhaarNumber: 1 });
guideSchema.index({ status: 1 });
guideSchema.index({ verified: 1 });
guideSchema.index({ location: 1 });

export default mongoose.model("Guide", guideSchema);
