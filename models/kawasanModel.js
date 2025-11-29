const mongoose = require("mongoose");

const kawasanSchema = new mongoose.Schema({
  nama_kawasan: {
    type: String,
    required: true,
  },

  nama_provinsi: {
    type: String,
    required: true,
  },

  wisata: {
    type: String,
    required: true,
  },

  penginapan: {
    type: Number,
    required: true,
  },

  kuliner: {
    type: Number,
    required: true,
  },
});

module.exports = mongoose.model("Kawasan", kawasanSchema);
