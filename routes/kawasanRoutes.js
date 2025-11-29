const express = require("express");
const router = express.Router();
const kawasanController = require("../controllers/kawasanController");

router.get("/", kawasanController.getDaftarKawasan);

router.get("/tambah", kawasanController.getTambahKawasan);

router.post("/tambah", kawasanController.tambahKawasan);

router.get("/edit/:id", kawasanController.getEditKawasan);

router.post("/edit/:id", kawasanController.editKawasan);

router.get("/delete/:id", kawasanController.deleteKawasan);

module.exports = router;