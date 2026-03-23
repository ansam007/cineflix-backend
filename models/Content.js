const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  videoUrl: {
    type: String, 
    required: true, // The most important part: the link to the actual video file
  },
  thumbnailUrl: {
    type: String, // The link to the movie poster image
  },
  genre: {
    type: String,
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('Content', contentSchema);