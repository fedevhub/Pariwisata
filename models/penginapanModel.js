const mongoose = require("mongoose");

const penginapanSchema = new mongoose.Schema(
  {
    id_kawasan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Kawasan",
      required: true,
    },
    nama_penginapan: {
      type: String,
      required: true,
    },
    foto_penginapan: {
      type: String,
      required: false,
    },
    kamar: {
      type: Number,
      required: true,
    },
    harga: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
    },
    jenis: {
      type: String,
      required: false,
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

module.exports = mongoose.model("Penginapan", penginapanSchema);
