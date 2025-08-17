// backend/models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Todo text is required'],
    trim: true,
    minlength: [3, 'Todo must be at least 3 characters'],
    maxlength: [200, 'Todo cannot exceed 200 characters']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  completed: {
    type: Boolean,
    default: false
  }
}, { 
  collection: 'todos', // Forces collection name
  versionKey: false // Removes __v field
});

// Create index for better performance
userSchema.index({ createdAt: 1 });

module.exports = mongoose.model('User', userSchema);