const mongoose = require("mongoose");

// 1. The Architect draws the Blueprint (Schema)
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // No two users can have the same email!
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["free_user", "subscriber", "admin"], // Removed guest, added free_user
      default: "free_user", // Every new registration gets this role automatically
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    planId: {
      type: mongoose.Schema.Types.ObjectId, // This will link to our future Plans!
      ref: "Plan",
      default: null, // Guests don't have a plan yet
    },
  },
  { timestamps: true },
); // Automatically adds 'createdAt' and 'updatedAt' dates!

// 2. The Factory builds the actual Model based on the Blueprint
module.exports = mongoose.model("User", userSchema);
