const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());
const cors = require("cors");
app.use(cors());


// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected Successfully!"))
.catch((err) => console.error("❌ MongoDB Connection Error:", err.message));

// Test route
app.get("/", (req, res) => {
  res.send("API is working ✅");
});

// Import complaints routes
const Complaint = require("./models/Complaint");

// Update complaint status
app.patch("/complaints/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });

    complaint.status = status;
    await complaint.save();
    res.json({ message: "Status updated successfully", complaint });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// GET complaints
app.get("/complaints", async (req, res) => {
  try {
    const complaints = await Complaint.find();
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST complaint
app.post("/complaints", async (req, res) => {
  try {
    const { title, description, location } = req.body;
    const complaint = new Complaint({
      title,
      description,
      location,
      status: "Pending", // default status
    });
    await complaint.save();
    res.status(201).json({ message: "Complaint created successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
