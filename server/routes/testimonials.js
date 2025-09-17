const express = require("express");
const router = express.Router();
const ReviewSchema = require("../models/reviewSchema");

router.get("/", (req, res) => {
  res.send("Hi. This is from route - GET /testimonials/");
});

router.post("/", async (req, res) => {
  try {
    const { review, rating } = req.body;
    if (!review || !rating) {
      res.status(400).json({ message: "All fields are required" });
    }

    const reviewSchema = new ReviewSchema({ review, rating });
    await reviewSchema.save();
    res.status(201).json({ message: "Review successfully Added" });
  } catch (error) {
    console.log(`Server Error : ${error}`);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

module.exports = router;
