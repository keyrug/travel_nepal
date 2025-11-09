import express from "express";
import {
  getPlaces,
  createPlace,
  getPlaceById,
  updatePlace,
  deletePlace,
} from "../controllers/placeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getPlaces);
router.get("/:id", getPlaceById);
router.post("/", protect, createPlace);
router.put("/:id", protect, updatePlace);
router.delete("/:id", protect, deletePlace)
export default router;
