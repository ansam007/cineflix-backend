const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: ['Basic', 'Standard', 'Premium'], // We strictly limit the plan names
  },
  price: {
    type: Number, // Notice this is a Number, not a String. We want to do math with it later.
    required: true,
  },
  resolution: {
    type: String, // e.g., "720p", "1080p", "4K"
    required: true,
  },
  devices: {
    type: Number, // e.g., 1, 2, or 4 screens at once
    required: true,
  }
});

module.exports = mongoose.model('Plan', planSchema);