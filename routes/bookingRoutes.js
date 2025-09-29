// import express from "express";
// import { createBooking, getTouristBookings, updateBookingStatus } from "../controllers/bookingController.js";
// import { protect } from "../middleware/authMiddleware.js"; // JWT middleware

// const router = express.Router();

// router.post("/", protect, createBooking);              // Tourist books
// router.get("/my-bookings", protect, getTouristBookings); // Tourist views bookings
// router.put("/:id/status", protect, updateBookingStatus); // Guide updates status

// export default router;
// routes/bookingRoutes.js
import express from 'express';
import Booking from '../models/Booking.js';
import { protect, requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post(
  '/',
  protect,
  requireRole('tourist'),
  async (req, res) => {
    try {
      const { guide, place, date, status } = req.body;
      if (!guide || !place) {
        throw new Error('guide and place are required');
      }

      const newBooking = new Booking({
        tourist: req.user._id,
        guide,
        place,
        date,
        status
      });

      const savedBooking = await newBooking.save();

      return res.status(201).json({
        success: true,
        guide:   savedBooking.guide,
        place:   savedBooking.place,
        booking: {
          id:        savedBooking._id,
          tourist:   savedBooking.tourist,
          date:      savedBooking.date,
          status:    savedBooking.status,
          createdAt: savedBooking.createdAt
        }
      });
    } catch (err) {
      return res.status(400).json({
        success: false,
        error:   String(err.message)
      });
    }
  }
);

export default router;

