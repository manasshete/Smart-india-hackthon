import Place from "../models/place.js";

// 📌 Create Place
export const createPlace = async (req, res) => {
  try {
    const { name, description, coordinates, category } = req.body;

    // Save file paths from multer
    const images = req.files["images"]?.map((file) => file.path) || [];
    const videos = req.files["videos"]?.map((file) => file.path) || [];

    const newPlace = new Place({
      name,
      description,
      coordinates,
      category,
      images,
      videos,
    });

    await newPlace.save();
    res.status(201).json(newPlace);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Get All Places
export const getPlaces = async (req, res) => {
  try {
    const places = await Place.find();
    res.json(places);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Get Place by ID
export const getPlaceById = async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ msg: "Place not found" });
    res.json(place);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Update Place
export const updatePlace = async (req, res) => {
  try {
    const updatedPlace = await Place.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedPlace);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Delete Place
export const deletePlace = async (req, res) => {
  try {
    await Place.findByIdAndDelete(req.params.id);
    res.json({ msg: "Place deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
