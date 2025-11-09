import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema({
  name: String,
  location: String,
  priceRange: String,
  description: String,
  contact: String,
  image: String,
  attraction: { type: mongoose.Schema.Types.ObjectId, ref: "Attraction" },
});

const Hotel = mongoose.model("Hotel", hotelSchema);
export default Hotel;
