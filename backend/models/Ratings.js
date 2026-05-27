const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema({

  storeName: {
    type: String,
    required: true,
  },

  userName: {
    type: String,
    required: true,
  },

  rating: {
    type: Number,
    required: true,
  },

});

module.exports = mongoose.model(
  "Rating",
  ratingSchema
);