const mongoose = require("mongoose");

// Define schema
const complaintSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  location: {
    type: String,
  },
  status: { 
    type: String, 
    default: "Pending" 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

// Create model
const Complaint = mongoose.model("Complaint", complaintSchema);

module.exports = Complaint;
