import mongoose from "mongoose";

const attractionSchema = new mongoose.Schema({
  name: String,
  description: String,
  location: String,
  image: String,
  place: { type: mongoose.Schema.Types.ObjectId, ref: "Place" },
  nearbyAttractions: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Attraction" },
  ],
  nearbyHotels: [{ type: mongoose.Schema.Types.ObjectId, ref: "Hotel" }],
});

const Attraction = mongoose.model("Attraction", attractionSchema);
export default Attraction;
