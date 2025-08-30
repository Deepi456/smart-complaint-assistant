const mongoose = require("mongoose");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    console.log("✅ MongoDB connected successfully to Smart City DB");
    process.exit(); // Exit after test
})
.catch(err => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
});
