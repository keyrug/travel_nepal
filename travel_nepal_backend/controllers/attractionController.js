import mongoose from "mongoose";
import Attraction from "../models/Attraction.js";
import Place from "../models/Place.js";

export const getAttraction = async (req, res) => {
  try {
    const attraction = await Attraction.findById(req.params.id)
      .populate("place")
      .populate("nearbyHotels");

    if (!attraction) {
      return res.status(404).json({ message: "Attraction not found" });
    }

    const nearbyAttractions = await Attraction.find({
      place: new mongoose.Types.ObjectId(attraction.place._id),
      _id: { $ne: attraction._id },
    });

    res.json({ ...attraction.toObject(), nearbyAttractions });
  } catch (err) {
    console.error("❌ Error fetching attraction:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createAttraction = async (req, res) => {
  try {
    const { name, description, location, place } = req.body;

    const attraction = new Attraction({ name, description, location, place });
    await attraction.save();

    await Place.findByIdAndUpdate(place, {
      $push: { attractions: attraction._id },
    });

    res.status(201).json(attraction);
  } catch (err) {
    console.error("❌ Error creating attraction:", err);
    res.status(500).json({ message: "Failed to create attraction" });
  }
};

export const getAllAttractions = async (req, res) => {
  try {
    const attractions = await Attraction.find().populate("place");
    res.json(attractions);
  } catch (err) {
    console.error("❌ Error fetching attractions:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateAttraction = async (req, res) => {
  try {
    const updated = await Attraction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
      .populate("place")
      .populate("nearbyHotels");

    if (!updated) {
      return res.status(404).json({ message: "Attraction not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error("❌ Error updating attraction:", err);
    res.status(500).json({ message: "Failed to update attraction" });
  }
};

export const deleteAttraction = async (req, res) => {
  try {
    const deleted = await Attraction.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Attraction not found" });
    }

    // Optional: remove reference from Place
    await Place.findByIdAndUpdate(deleted.place, {
      $pull: { attractions: deleted._id },
    });

    res.json({ message: "Attraction deleted" });
  } catch (err) {
    console.error("❌ Error deleting attraction:", err);
    res.status(500).json({ message: "Failed to delete attraction" });
  }
};
