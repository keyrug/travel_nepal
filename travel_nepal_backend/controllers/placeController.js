import Place from "../models/Place.js";

export const getPlaces = async (req, res) => {
  try {
    const places = await Place.find().populate("attractions");
    res.json(places);
  } catch (err) {
    console.error("❌ Error fetching places:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createPlace = async (req, res) => {
  try {
    const place = new Place(req.body);
    await place.save();
    res.status(201).json(place);
  } catch (err) {
    console.error("❌ Error creating place:", err);
    res.status(500).json({ message: "Failed to create place" });
  }
};

export const getPlaceById = async (req, res) => {
  try {
    const place = await Place.findById(req.params.id).populate("attractions");
    if (!place) {
      return res.status(404).json({ message: "Place not found" });
    }
    res.json(place);
  } catch (err) {
    console.error("❌ Error fetching place by ID:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updatePlace = async (req, res) => {
  try {
    const updated = await Place.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).populate("attractions");

    if (!updated) {
      return res.status(404).json({ message: "Place not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error("❌ Error updating place:", err);
    res.status(500).json({ message: "Failed to update place" });
  }
};

export const deletePlace = async (req, res) => {
  try {
    const deleted = await Place.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Place not found" });
    }

    res.json({ message: "Place deleted" });
  } catch (err) {
    console.error("❌ Error deleting place:", err);
    res.status(500).json({ message: "Failed to delete place" });
  }
};
