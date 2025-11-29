const express = require("express");
const router = express.Router();
const penginapanController = require("../controllers/penginapanController");
const uploadImage = require("../middleware/uploadImage");

// Routes utama penginapan
router.get("/", penginapanController.getDaftarPenginapan);
router.get("/tambah", penginapanController.getTambahPenginapan);
router.post(
  "/tambah",
  uploadImage.single("foto_penginapan"),
  penginapanController.tambahPenginapan
);
router.get("/edit/:id", penginapanController.getEditPenginapan);
router.post(
  "/update/:id",
  uploadImage.single("foto_penginapan"),
  penginapanController.updatePenginapan
);
router.get("/delete/:id", penginapanController.deletePenginapan);

// Routes deskripsi
router.get("/:id/deskripsi/add", penginapanController.getTambahDeskripsi);
router.post(
  "/:id/deskripsi/add",
  uploadImage.single("foto_penginapan"),
  penginapanController.postTambahDeskripsi
);

// Routes edit deskripsi
router.get("/:id/deskripsi/edit", penginapanController.getEditDeskripsi);
router.post(
  "/:id/deskripsi/edit",
  uploadImage.single("foto_penginapan"),
  penginapanController.updateDeskripsi
);

module.exports = router;
