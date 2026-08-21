const mongoose = require('mongoose');

const flatSchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: true,
      trim: true,
    },

    streetName: {
      type: String,
      required: true,
      trim: true,
    },

    streetNumber: {
      type: Number,
      required: true,
    },

    areaSize: {
      type: Number,
      required: true,
    },

    hasAc: {
      type: Boolean,
      required: true,
    },

    yearBuilt: {
      type: Number,
      required: true,
    },

    rentPrice: {
      type: Number,
      required: true,
    },

    dateAvailable: {
      type: Date,
      required: true,
    },

    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Flat = mongoose.model('Flat', flatSchema);

module.exports = Flat;