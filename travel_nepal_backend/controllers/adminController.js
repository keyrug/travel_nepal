import Admin from "../models/Admin.js";
import jwt from "jsonwebtoken";

export const registerAdmin = async (req, res) => {
  const { username, password } = req.body;
  const exists = await Admin.findOne({ username });
  if (exists) return res.status(400).json({ message: "Admin exists" });

  const admin = new Admin({ username, password });
  await admin.save();
  res.status(201).json({ message: "Admin Created" });
};

// exports.loginAdmin = async (req, res) => {
//   const { username, password } = req.body;
//   const admin = await Admin.findOne({ username });
//   if (admin && (await admin.matchPassword(password))) {
//     const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
//       expiresIn: "1d",
//     });
//   } else {
//     res.status(401).json({ message: "Invalid credentials" });
//   }
// };

export const loginAdmin = async (req, res) => {
  console.log("🔐 Login route hit"); // ✅ Add this

  const { username, password } = req.body;
  console.log("📥 Received:", username, password); // ✅ Log input

  const admin = await Admin.findOne({ username });
  if (!admin) {
    console.log("❌ Admin not found");
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isMatch = await admin.matchPassword(password);
  if (!isMatch) {
    console.log("❌ Password mismatch");
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  console.log("✅ Login successful, token generated");
  res.status(200).json({ token });
};
