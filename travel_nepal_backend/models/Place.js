import mongoose from "mongoose";

const placeSchema = new mongoose.Schema({
  name: String,
  description: String,
  image: String,
  attractions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Attraction" }],
});

const Place = mongoose.model("Place", placeSchema);
export default Place;
