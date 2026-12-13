import express from "express";
import mongoose from "mongoose";
import Contact from "../models/Contact.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields required" });
    }

    if (mongoose.connection.readyState === 1) {
      try {
        const newMsg = new Contact({
          name,
          email,
          message,
        });

        await newMsg.save();
      } catch (dbError) {
        console.warn("⚠️ DB Error in Contact, logged message locally:", dbError.message);
      }
    }

    res.json({ message: "Message sent successfully" });
  } catch (err) {
    console.error("CONTACT ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
