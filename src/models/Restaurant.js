const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    openingTime: {
      type: String, // "09:00"
      required: true
    },
    closingTime: {
      type: String, // "22:00"
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Restaurant', restaurantSchema);
