const mongoose = require('mongoose');

const flatSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    configuration: {
      type: String,
      required: true,
    },
    floor: {
      type: String,
    },
    facing: {
      type: String,
    },
    sqft: {
      type: Number,
      required: true,
    },
    furnishing: {
      type: String,
    },
    description: {
      type: String,
    },
    ownerName: {
      type: String,
    },
    phone: {
      type: String,
    },
    images: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
    toObject: {
      virtuals: true,
    },
  }
);

module.exports = mongoose.model('Flat', flatSchema);
