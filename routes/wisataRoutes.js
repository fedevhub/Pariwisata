const express = require("express");
const router = express.Router();
const wisataController = require("../controllers/wisataController");
const uploadImage = require("../middleware/uploadImage");

// Routes utama wisata
router.get("/", wisataController.getDaftarWisata);
router.get("/tambah", wisataController.getTambahWisata);
router.post(
  "/tambah",
  uploadImage.single("foto_wisata"),
  wisataController.tambahWisata
);
router.get("/edit/:id", wisataController.getEditWisata);
router.post(
  "/update/:id",
  uploadImage.single("foto_wisata"),
  wisataController.updateWisata
);
router.get("/delete/:id", wisataController.deleteWisata);

// Routes deskripsi
router.get("/:id/deskripsi/add", wisataController.getTambahDeskripsi);
router.post(
  "/:id/deskripsi/add",
  uploadImage.single("foto_wisata"),
  wisataController.postTambahDeskripsi
);

// Routes edit deskripsi
router.get("/:id/deskripsi/edit", wisataController.getEditDeskripsi);
router.post(
  "/:id/deskripsi/edit",
  uploadImage.single("foto_wisata"),
  wisataController.updateDeskripsi
);

module.exports = router;
