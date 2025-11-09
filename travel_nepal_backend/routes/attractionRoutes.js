import express from "express";
import {
  getAttraction,
  createAttraction,
  getAllAttractions,
  updateAttraction,
  deleteAttraction,
} from "../controllers/attractionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllAttractions);
router.get("/:id", getAttraction);
router.post("/", protect, createAttraction);
router.put("/:id", protect, updateAttraction);
router.delete("/:id", protect, deleteAttraction);

export default router;
