

const express = require("express");
const mongoose = require("mongoose");
const enquiryrouter = require("./app/routes/web/enquiryroutes");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ✅ Enable CORS first
app.use(cors({ origin: "http://localhost:5173" }));

// ✅ Parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Routes
app.use("/api/website/enquiry", enquiryrouter);

// Test route
app.get("/", (req, res) => res.send("Hello, world!"));

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/userenquiry')
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(process.env.PORT || 5000, () => console.log("Server running"));
  })
  .catch((err) => console.error("MongoDB connection error:", err));
