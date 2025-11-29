const mongoose = require("mongoose");

const kulinerSchema = new mongoose.Schema({
  id_kawasan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Kawasan",
    required: true,
  },

  nama_kuliner: {
    type: String,
    required: true,
  },

  foto_kuliner: {
    type: String,
    required: false,
  },

  kapasitas: {
    type: Number,
    required: true,
  },

  jenis: {
    type: String,
    required: true,
  },

  rating: {
    type: String,
    required: true,
  },
  deskripsi: {
    type: String,
    required: false,
  },
  alamat: {
    type: String,
    required: false,
  },
  telepon: {
    type: String,
    required: false,
  },
});

module.exports = mongoose.model("Kuliner", kulinerSchema);
