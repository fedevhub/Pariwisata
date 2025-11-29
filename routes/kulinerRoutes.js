const express = require("express");
const router = express.Router();
const kulinerController = require("../controllers/kulinerController");
const uploadImage = require("../middleware/uploadImage");

router.get("/", kulinerController.getDaftarKuliner);
router.get("/tambah", kulinerController.getTambahKuliner);
router.post(
  "/tambah",
  uploadImage.single("foto_kuliner"),
  kulinerController.tambahKuliner
);
router.get("/edit/:id", kulinerController.getEditKuliner);
router.post(
  "/update/:id",
  uploadImage.single("foto_kuliner"),
  kulinerController.updateKuliner
);
router.get("/delete/:id", kulinerController.deleteKuliner);

// Routes deskripsi
router.get("/:id/deskripsi/add", kulinerController.getTambahDeskripsi);
router.post(
  "/:id/deskripsi/add",
  uploadImage.single("foto_kuliner"),
  kulinerController.postTambahDeskripsi
);

// Routes edit deskripsi
router.get("/:id/deskripsi/edit", kulinerController.getEditDeskripsi);
router.post(
  "/:id/deskripsi/edit",
  uploadImage.single("foto_kuliner"),
  kulinerController.updateDeskripsi
);

module.exports = router;
