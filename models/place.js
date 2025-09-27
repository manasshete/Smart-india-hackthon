import mongoose from "mongoose";

const placeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    coordinates: { type: String, required: true }, // "lat,long"
    category: { type: String, required: true },
    images: [{ type: String }], // file paths
    videos: [{ type: String }]  // file paths
  },
  { timestamps: true }
);

export default mongoose.model("Place", placeSchema);
