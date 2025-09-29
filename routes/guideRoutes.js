import express from 'express';
import bcrypt from 'bcryptjs';
import { uploadGuideFiles } from '../middleware/uploadMiddleware.js';
import Guide from '../models/Guide.js';

const router = express.Router();

router.post('/register', uploadGuideFiles.fields([
    { name: 'profileImage', maxCount: 1 },
    { name: 'aadhaarCard', maxCount: 1 },
    { name: 'guide', maxCount: 1 }  // Optional guide certificate
]), async (req, res) => {
    try {
        // Check required files
        if (!req.files || !req.files.profileImage || !req.files.aadhaarCard) {
            return res.status(400).json({ 
                error: 'Profile image and Aadhaar card are required' 
            });
        }

        const {
            name,
            email,
            password,
            phone,
            aadhaarNumber,
            address,
            languages,
            location,
            experience,
            bio,
            specialties
        } = req.body;

        // Validate required fields
        if (!name || !email || !password || !phone || !aadhaarNumber || !address || !location) {
            return res.status(400).json({ 
                error: 'All required fields must be provided' 
            });
        }

        // Validate Aadhaar number
        if (!/^\d{12}$/.test(aadhaarNumber)) {
            return res.status(400).json({ 
                error: 'Aadhaar number must be 12 digits' 
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Get uploaded files
        const profileImage = req.files.profileImage[0];
        const aadhaarCard = req.files.aadhaarCard[0];
        const guideDocument = req.files.guide ? req.files.guide[0] : null;

        // Create new guide
        const newGuide = new Guide({
            name,
            email,
            password: hashedPassword,
            phone,
            aadhaarNumber,
            address,
            languages: languages ? languages.split(',').map(lang => lang.trim()) : [],
            location,
            experience: parseInt(experience) || 0,
            bio,
            specialties: specialties ? specialties.split(',').map(spec => spec.trim()) : [],
            profileImage: profileImage.filename,
            aadhaarCard: aadhaarCard.filename,
            guideDocument: guideDocument ? guideDocument.filename : null,
            documents: {
                profileImage: {
                    filename: profileImage.filename,
                    originalname: profileImage.originalname,
                    size: profileImage.size
                },
                aadhaarCard: {
                    filename: aadhaarCard.filename,
                    originalname: aadhaarCard.originalname,
                    size: aadhaarCard.size
                },
                ...(guideDocument && {
                    guideDocument: {
                        filename: guideDocument.filename,
                        originalname: guideDocument.originalname,
                        size: guideDocument.size
                    }
                })
            },
            status: 'pending'
        });

        const savedGuide = await newGuide.save();

        // Return response without password
        const { password: _, ...guideResponse } = savedGuide.toObject();
        
        res.status(201).json({
            message: 'Guide registration successful. Awaiting admin approval.',
            guide: {
                id: guideResponse._id,
                name: guideResponse.name,
                email: guideResponse.email,
                status: guideResponse.status,
                verified: guideResponse.verified,
                createdAt: guideResponse.createdAt
            }
        });

    } catch (error) {
        console.error('Guide registration error:', error);
        
        if (error.code === 11000) {
            if (error.keyPattern?.email) {
                return res.status(400).json({ error: 'Email already exists' });
            }
            if (error.keyPattern?.aadhaarNumber) {
                return res.status(400).json({ error: 'Aadhaar number already registered' });
            }
        }
        
        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: error.message });
        }
        
        res.status(500).json({ error: 'Guide registration failed' });
    }
});

export default router;
