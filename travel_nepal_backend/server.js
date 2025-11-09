// // const express = require("express");
// // const cors = require("cors");
// // const dotenv = require("dotenv");
// // const connectDB = require("./config/db");
// // const path = require("path");
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import connectDB from "./config/db.js";
// import path from "path";
// dotenv.config();
// connectDB();
// const app = express();
// app.use(cors());
// app.use(express.json());

// // Serve uploaded images
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // Image upload route
// app.use("/api/upload", require("./routes/upload"));

// app.use("/api/places", require("./routes/placeRoutes"));
// app.use("/api/attractions", require("./routes/attractionRoutes"));
// app.use("/api/hotels", require("./routes/hotelRoutes"));
// app.use("/api/admin", require("./routes/adminRoutes"));

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";

// Route imports
import uploadRoutes from "./routes/upload.js";
import placeRoutes from "./routes/placeRoutes.js";
import attractionRoutes from "./routes/attractionRoutes.js";
import hotelRoutes from "./routes/hotelRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

// Setup __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express
const app = express();
app.use(cors());
app.use(express.json());

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/upload", uploadRoutes);
app.use("/api/places", placeRoutes);
app.use("/api/attractions", attractionRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/admin", adminRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
