// routes/landing.js
const express = require("express");
const router = express.Router();
const Wisata = require("../models/wisataModel");
const Penginapan = require("../models/penginapanModel");
const Kuliner = require("../models/kulinerModel");

router.get("/", async (req, res) => {
  try {
    const wisata = await Wisata.find().populate("id_kawasan").lean();
    const penginapan = await Penginapan.find().populate("id_kawasan").lean();
    const kuliner = await Kuliner.find().populate("id_kawasan").lean();

    // hero/about images — sesuaikan path atau ganti dengan /img/namafile
    const heroImageUrl = "/img/hero-default.jpg"; // ganti sesuai file actual
    const aboutImageUrl = "/img/about-default.jpg";

    res.render("landing", {
      wisata,
      penginapan,
      kuliner,
      heroImageUrl,
      aboutImageUrl,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error load landing");
  }
});

module.exports = router;
