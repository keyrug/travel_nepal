import Attraction from "../models/Attraction.js";
import Hotel from "../models/Hotel.js";

// GET /hotels or /hotels?near=<attractionId>
export const getHotels = async (req, res) => {
  try {
    const { near } = req.query;
    const hotels = near
      ? await Hotel.find({ attraction: near })
      : await Hotel.find();
    res.json(hotels);
  } catch (err) {
    console.error("❌ Error fetching hotels:", err);
    res.status(500).json({ message: "Failed to fetch hotels" });
  }
};

// POST /hotels
export const createHotel = async (req, res) => {
  try {
    // 1. Create and save the hotel
    const hotel = new Hotel(req.body);
    await hotel.save();

    // 2. Link hotel to attraction's nearbyHotels array
    if (req.body.attraction) {
      await Attraction.findByIdAndUpdate(req.body.attraction, {
        $addToSet: { nearbyHotels: hotel._id },
      });
    }

    // 3. Respond with the created hotel
    res.status(201).json(hotel);
  } catch (err) {
    console.error("❌ Error creating hotel:", err);
    res.status(500).json({ message: "Failed to create hotel" });
  }
};

export const updateHotel = async (req, res) => {
  try {
    const updated = await Hotel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error("❌ Error updating hotel:", err);
    res.status(500).json({ message: "Failed to update hotel" });
  }
};

export const deleteHotel = async (req, res) => {
  try {
    const deleted = await Hotel.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    // Optional: remove hotel from nearbyHotels of any attraction
    await Attraction.updateMany(
      { nearbyHotels: deleted._id },
      { $pull: { nearbyHotels: deleted._id } }
    );

    res.json({ message: "Hotel deleted" });
  } catch (err) {
    console.error("❌ Error deleting hotel:", err);
    res.status(500).json({ message: "Failed to delete hotel" });
  }
};
