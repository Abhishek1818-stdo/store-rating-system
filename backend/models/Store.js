const mongoose = require("mongoose");

const storeSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  owner: {
    type: String,
    required: true
  },

  rating: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    default: "Active"
  }

});

module.exports = mongoose.model("Store", storeSchema);