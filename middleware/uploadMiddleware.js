// import multer from "multer";
// import path from "path";

// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, "uploads/guides/"); // folder to store guide files
//     },
//     filename: function (req, file, cb) {
//         cb(null, Date.now() + "-" + file.originalname);
//     }
// });

// const fileFilter = (req, file, cb) => {
//     // Accept only images or PDFs
//     const allowedTypes = /jpeg|jpg|png|pdf/;
//     const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = allowedTypes.test(file.mimetype);
//     if (extname && mimetype) cb(null, true);
//     else cb("Error: Only images or PDFs are allowed");
// };

// export const uploadGuideFile = multer({ storage, fileFilter });

import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from 'url';

// Get current directory for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define upload directories
const uploadDirs = {
    guides: path.join(__dirname, "..", "uploads", "guides"),
    documents: path.join(__dirname, "..", "uploads", "documents"),
    profile: path.join(__dirname, "..", "uploads", "profile")
};





// Ensure all directories exist
Object.values(uploadDirs).forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log("Created upload directory:", dir);
    }
});

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        let uploadPath;
        
        // Route files to appropriate folders based on field name
        if (file.fieldname === 'profileImage') {
            uploadPath = uploadDirs.profile;
        } else if (file.fieldname === 'aadhaarCard') {
            uploadPath = uploadDirs.documents;
        } else {
            uploadPath = uploadDirs.guides; // default
        }
        
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        // Add fieldname prefix and sanitize filename
        const sanitizedName = file.originalname.replace(/\s+/g, '_');
        const timestamp = Date.now();
        cb(null, `${file.fieldname}_${timestamp}-${sanitizedName}`);
    }
});

const fileFilter = (req, file, cb) => {
    // Different validations based on field name
    if (file.fieldname === 'profileImage') {
        // Only images for profile
        const allowedTypes = /jpeg|jpg|png/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (extname && mimetype) {
            cb(null, true);
        } else {
            cb(new Error("Profile image must be JPEG, JPG, or PNG"), false);
        }
    } else if (file.fieldname === 'aadhaarCard') {
        // Images or PDFs for Aadhaar
        const allowedTypes = /jpeg|jpg|png|pdf/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (extname && mimetype) {
            cb(null, true);
        } else {
            cb(new Error("Aadhaar card must be JPEG, JPG, PNG, or PDF"), false);
        }
    } else {
        // Default validation for other files
        const allowedTypes = /jpeg|jpg|png|pdf/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (extname && mimetype) {
            cb(null, true);
        } else {
            cb(new Error("Only images (JPEG, JPG, PNG) or PDFs are allowed"), false);
        }
    }
};

// Export multiple file upload configuration
export const uploadGuideFiles = multer({ 
    storage, 
    fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB limit per file
        files: 2 // maximum 2 files
    }
});

// Export single file upload (for backward compatibility)
export const uploadGuideFile = multer({ storage, fileFilter });
