const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Book name is required'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Author name is required'],
    trim: true
  },
  release_year: {
    type: Number,
    required: [true, 'Release year is required'],
    min: [0, 'Invalid release year'],
    max: [new Date().getFullYear(), 'Release year cannot be in the future']
  },
  publisher: {
    type: String,
    required: [true, 'Publisher name is required'],
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Book type is required'],
    lowercase: true,
   enum: {
  values: ["novel",
        "romance",
        "self help",
        "health",
        "economics",
        "cooking",
        "travelling",
        "tech",
        "history"],
  message: '{VALUE} is not a valid book type'
}
  },
  pricing: {
    type: Number,
    required: [true, 'Pricing is required'],
    min: [0, 'Price cannot be negative']
  },
  likes: {
    type: Number,
    default: 0,
    min: [0, 'Likes cannot be negative']
  },
  rating: {
    type: Number,
    default: 0,
    min: [0, 'Rating cannot be less than 0'],
    max: [5, 'Rating cannot be more than 5']
  },
  cover_image_url: {
    type: String,
    default: 'https://via.placeholder.com/150',
    trim: true
  }
}, {
  timestamps: true 
});

module.exports = mongoose.model('Book', bookSchema);