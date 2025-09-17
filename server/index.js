const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Import
const testimonials = require("./routes/testimonials");

// Constant declear
const PORT = 5000;
const DB_URI = process.env.DB_URI;

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose
  .connect(DB_URI)
  .then(() => console.log("MongoDB connect successfully."))
  .catch((e) => console.log(`Failed to connect mongodb. Error : ${e}`));

// Routing
app.use("/testimonials", testimonials);

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
