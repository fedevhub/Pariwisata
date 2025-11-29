const Penginapan = require("../models/penginapanModel");
const Kawasan = require("../models/kawasanModel");
const fs = require("fs");
const path = require("path");

const penginapanController = {
  getDaftarPenginapan: async (req, res) => {
    try {
      const penginapan = await Penginapan.find().populate("id_kawasan");
      res.render("penginapan/daftarPenginapan", { penginapan });
    } catch (err) {
      console.error("Error getDaftarPenginapan:", err);
      res.status(500).send("Gagal ambil data");
    }
  },

  getTambahPenginapan: async (req, res) => {
    try {
      const kawasan = await Kawasan.find();
      // PERBAIKAN: Hanya kirim kawasan, tidak perlu penginapan untuk form tambah
      res.render("penginapan/tambahPenginapan", { kawasan });
    } catch (err) {
      console.error("Error getTambahPenginapan:", err);
      res.status(500).send("Gagal memuat form tambah penginapan");
    }
  },

  tambahPenginapan: async (req, res) => {
    try {
      const foto = req.file ? req.file.filename : null;
      const {
        id_kawasan,
        nama_penginapan,
        harga,
        rating,
        telepon,
        kamar,
      } = req.body;

      await Penginapan.create({
        id_kawasan,
        nama_penginapan,
        harga: harga || null,
        rating: rating || null,
        telepon: telepon || "",
        kamar: kamar || "",
        foto_penginapan: foto,
      });

      res.redirect("/penginapan");
    } catch (err) {
      console.error("Error tambahPenginapan:", err);
      res.status(500).send("Gagal tambah penginapan: " + err.message);
    }
  },

  getEditPenginapan: async (req, res) => {
    try {
      const penginapan = await Penginapan.findById(req.params.id);
      const kawasan = await Kawasan.find();
      res.render("penginapan/editPenginapan", { penginapan, kawasan });
    } catch (err) {
      console.error("Error getEditPenginapan:", err);
      res.status(500).send("Gagal memuat form edit");
    }
  },

  updatePenginapan: async (req, res) => {
    try {
      const foto = req.file ? req.file.filename : null;

      const data = {
        id_kawasan: req.body.id_kawasan,
        nama_penginapan: req.body.nama_penginapan,
        harga: req.body.harga || null,
        rating: req.body.rating || null,
        telepon: req.body.telepon || "",
        kamar: req.body.kamar || "",
      };

      if (foto) {
        // Hapus foto lama jika ada
        const penginapanLama = await Penginapan.findById(req.params.id);
        if (penginapanLama && penginapanLama.foto_penginapan) {
          const imgPath = path.join(
            __dirname,
            "../public/img/",
            penginapanLama.foto_penginapan
          );
          if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
        }
        data.foto_penginapan = foto;
      }

      await Penginapan.findByIdAndUpdate(req.params.id, data, {
        new: true,
        runValidators: true,
      });
      res.redirect("/penginapan");
    } catch (err) {
      console.error("Error updatePenginapan:", err);
      res.status(500).send("Gagal update: " + err.message);
    }
  },

  deletePenginapan: async (req, res) => {
    try {
      const penginapan = await Penginapan.findById(req.params.id);

      if (penginapan && penginapan.foto_penginapan) {
        const imgPath = path.join(
          __dirname,
          "../public/img/",
          penginapan.foto_penginapan
        );
        if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
      }

      await Penginapan.findByIdAndDelete(req.params.id);
      res.redirect("/penginapan");
    } catch (err) {
      console.error("Error deletePenginapan:", err);
      res.status(500).send("Gagal hapus");
    }
  },

  getDetailPenginapan: async (req, res) => {
    try {
      const id = req.params.id;
      const penginapan = await Penginapan.findById(id).populate("id_kawasan");

      if (!penginapan) {
        return res.status(404).send("Data penginapan tidak ditemukan");
      }

      res.render("penginapan/detailModal", {
        data: penginapan,
        layout: false,
      });
    } catch (error) {
      console.error("Error getDetailPenginapan:", error);
      res
        .status(500)
        .send("Terjadi kesalahan saat mengambil detail penginapan");
    }
  },

  // EDIT DESKRIPSI - PERBAIKAN: nama file view
  getEditDeskripsi: async (req, res) => {
    try {
      const penginapan = await Penginapan.findById(req.params.id);
      const kawasan = await Kawasan.find();

      if (!penginapan) {
        return res.status(404).send("Data penginapan tidak ditemukan");
      }

      const penginapanFormatted = {
        ...penginapan._doc,
        harga_formatted: penginapan.harga
          ? "Rp " + parseInt(penginapan.harga).toLocaleString("id-ID")
          : "",
      };

      res.render("penginapan/editDeskripsiPenginapan", {
        penginapan: penginapanFormatted,
        kawasan,
      });

    } catch (err) {
      console.error("Error getEditDeskripsi:", err);
      res.status(500).send("Gagal memuat form edit deskripsi");
    }
  },

  updateDeskripsi: async (req, res) => {
    try {
      const foto = req.file ? req.file.filename : null;

      const updateData = {
        deskripsi: req.body.deskripsi || "",
        alamat: req.body.alamat || "",
      };

      if (foto) {
        // Hapus foto lama jika ada
        const penginapanLama = await Penginapan.findById(req.params.id);
        if (penginapanLama && penginapanLama.foto_penginapan) {
          const imgPath = path.join(
            __dirname,
            "../public/img/",
            penginapanLama.foto_penginapan
          );
          if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
        }
        updateData.foto_penginapan = foto;
      }

      const updatedPenginapan = await Penginapan.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true, runValidators: true }
      );

      console.log("Data yang diupdate:", updateData);
      console.log("Hasil update:", updatedPenginapan);

      res.redirect("/penginapan");
    } catch (err) {
      console.error("Error updateDeskripsi:", err);
      res.status(500).send("Gagal update deskripsi: " + err.message);
    }
  },

  // TAMBAH DESKRIPSI - PERBAIKAN: nama file view
  getTambahDeskripsi: async (req, res) => {
    try {
      const penginapan = await Penginapan.findById(req.params.id);
      const kawasan = await Kawasan.find();

      if (!penginapan) {
        return res.status(404).send("Data penginapan tidak ditemukan");
      }

      // PERBAIKAN: Render file yang benar
      res.render("penginapan/tambahDeskripsiPenginapan", {
        penginapan,
        kawasan,
      });
    } catch (err) {
      console.error("Error getTambahDeskripsi:", err);
      res.status(500).send("Gagal memuat form tambah deskripsi");
    }
  },

  postTambahDeskripsi: async (req, res) => {
    try {
      const foto = req.file ? req.file.filename : null;

      const updateData = {
        deskripsi: req.body.deskripsi || "",
        alamat: req.body.alamat || "",
      };

      if (foto) {
        // Hapus foto lama jika ada
        const penginapanLama = await Penginapan.findById(req.params.id);
        if (penginapanLama && penginapanLama.foto_penginapan) {
          const imgPath = path.join(
            __dirname,
            "../public/img/",
            penginapanLama.foto_penginapan
          );
          if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
        }
        updateData.foto_penginapan = foto;
      }

      await Penginapan.findByIdAndUpdate(req.params.id, updateData, {
        new: true,
        runValidators: true,
      });

      res.redirect("/penginapan");
    } catch (err) {
      console.error("Error postTambahDeskripsi:", err);
      res.status(500).send("Gagal update deskripsi: " + err.message);
    }
  },
};

module.exports = penginapanController;
