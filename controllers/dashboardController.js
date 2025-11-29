const Wisata = require("../models/wisataModel");
const Penginapan = require("../models/penginapanModel");
const Kuliner = require("../models/kulinerModel");
const Kawasan = require("../models/kawasanModel");

exports.getDashboard = async (req, res) => {
  try {
    const totalWisata = await Wisata.countDocuments();
    const totalPenginapan = await Penginapan.countDocuments();
    const totalKuliner = await Kuliner.countDocuments();
    const totalKawasan = await Kawasan.countDocuments();

    res.render("admin/dashboard", {
      stats: {
        totalWisata,
        totalPenginapan,
        totalKuliner,
        totalKawasan,
      },
    });
  } catch (err) {
    console.error(err);
    res.send("Error loading dashboard");
  }
};
