const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Content = require("../models/Content"); // Our Movie Blueprint
const auth = require("../middleware/authMiddleware"); // Our Bouncer
const jwt = require("jsonwebtoken");

// ==========================================
// ROUTE: Get Public Teaser Movies
// METHOD: GET (Public - No Auth Required!)
// ==========================================
router.get("/teasers", async (req, res) => {
  try {
    // We grab exactly 6 movies from the database. No wristband required.
    const teasers = await Content.find().limit(6);
    res.json(teasers);
  } catch (error) {
    console.error("Fetch Teasers Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// ==========================================
// ROUTE: Get All Movies
// METHOD: GET (Protected)
// ==========================================
router.get("/movies", auth, async (req, res) => {
  try {
    // 1. Since 'auth' is sitting in the middle, this code only runs if the wristband is valid
    // 2. Fetch every single movie from the Vault
    const movies = await Content.find();

    // 3. Send them to the user
    res.json(movies);
  } catch (error) {
    console.error("Fetch Movies Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// ==========================================
/// ROUTE: Subscribe to a Plan
// METHOD: POST (Protected)
// ==========================================
router.post("/subscribe", auth, async (req, res) => {
  try {
    const { planId } = req.body;

    // 1. Upgrade the user in the database
    const updatedUser = await User.findByIdAndUpdate(
      req.user.userId,
      { planId: planId, role: "subscriber" }, // This role upgrade is critical!
      { new: true },
    );

    // 2. Print a brand new VIP wristband with their new 'subscriber' status inside
    const newToken = jwt.sign(
      { userId: updatedUser._id, role: updatedUser.role },
      process.env.JWT_SECRET,
      { expiresIn: "30d" },
    );

    // 3. Send the new token back to the frontend
    res.json({
      message: "✅ Subscription updated!",
      user: updatedUser,
      token: newToken, // Sending the new wristband!
    });
  } catch (error) {
    res.status(500).json({ message: "Subscription failed" });
  }
});

// ROUTE: Cancel Subscription
// METHOD: POST (Protected)
// ==========================================
router.post("/cancel", auth, async (req, res) => {
  try {
    // 1. Downgrade the user in the database
    const updatedUser = await User.findByIdAndUpdate(
      req.user.userId,
      { planId: null, role: "free_user" }, // Strip the plan and reset role
      { new: true },
    );

    // 2. Print a new downgraded wristband so the frontend paywalls them again
    const newToken = jwt.sign(
      { userId: updatedUser._id, role: updatedUser.role },
      process.env.JWT_SECRET,
      { expiresIn: "30d" },
    );

    res.json({
      message: "Subscription cancelled successfully",
      token: newToken,
    });
  } catch (error) {
    res.status(500).json({ message: "Cancellation failed" });
  }
});

// ROUTE: Get Current User's Profile & Plan
// METHOD: GET (Protected)
// ==========================================
router.get("/profile", auth, async (req, res) => {
  try {
    // req.user.userId comes from the decoded JWT wristband
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Send back the user data (which includes their specific planId)
    res.json(user);
  } catch (error) {
    console.error("Profile Fetch Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;
