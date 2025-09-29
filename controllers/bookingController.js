import Booking from "../models/booking.js";

// Create Booking (Tourist books a guide)
export const createBooking = async (req, res) => {
  try {
    const { guideId, placeId, date, numberOfPeople } = req.body;

    const booking = new Booking({
      tourist: req.user.id, 
      guide: guideId,
      place: placeId,
      date,
      numberOfPeople,
    });

    await booking.save();
    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Get all bookings for tourist
export const getTouristBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ tourist: req.user.id })
      .populate("guide", "name email")
      .populate("place", "name location");

    res.json({ success: true, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Guide accepts/rejects booking
export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
