const mongoose = require("mongoose");

const wisataSchema = new mongoose.Schema(
  {
    id_kawasan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Kawasan",
      required: true,
    },
    nama_wisata: {
      type: String,
      required: true,
    },
    foto_wisata: {
      type: String,
      required: false,
    },
    jenis: {
      type: String,
      required: false,
    },
    harga: {
      type: String, 
      required: true,
    },
    rating: {
      type: Number,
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
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Wisata", wisataSchema);
