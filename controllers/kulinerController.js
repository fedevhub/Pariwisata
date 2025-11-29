const Kuliner = require("../models/kulinerModel");
const Kawasan = require("../models/kawasanModel");
const path = require("path");
const fs = require("fs");

const kulinerController = {
  getDaftarKuliner: async (req, res) => {
    try {
      const kuliner = await Kuliner.find().populate("id_kawasan");
      res.render("kuliner/daftarKuliner", { kuliner });
    } catch (error) {
      console.error(error);
      res.status(500).send("Terjadi kesalahan saat mengambil data kuliner");
    }
  },

  getTambahKuliner: async (req, res) => {
    try {
      const kawasan = await Kawasan.find();
      res.render("kuliner/tambahKuliner", {
        kawasan,
        kuliner: {}, // Tambahkan ini untuk menghindari error
      });
    } catch (error) {
      console.error(error);
      res.status(500).send("Terjadi kesalahan saat membuka form");
    }
  },

  tambahKuliner: async (req, res) => {
    try {
      const foto = req.file ? req.file.filename : null;
      const {
        id_kawasan,
        nama_kuliner,
        kapasitas,
        jenis,
        rating,
        telepon,
        deskripsi,
        alamat,
      } = req.body;

      // Validasi field required
      if (!nama_kuliner || !id_kawasan) {
        const kawasan = await Kawasan.find();
        return res.status(400).render("kuliner/tambahKuliner", {
          kawasan,
          kuliner: req.body,
          error: "Nama kuliner dan kawasan harus diisi",
        });
      }

      await Kuliner.create({
        id_kawasan,
        nama_kuliner,
        kapasitas: kapasitas || 0,
        jenis: jenis || "",
        rating: rating || 0,
        telepon: telepon || "",
        deskripsi: deskripsi || "",
        alamat: alamat || "",
        foto_kuliner: foto,
      });

      res.redirect("/kuliner");
    } catch (error) {
      console.error("Error tambahKuliner:", error);
      const kawasan = await Kawasan.find();
      res.status(500).render("kuliner/tambahKuliner", {
        kawasan,
        kuliner: req.body,
        error: "Gagal tambah kuliner: " + error.message,
      });
    }
  },

  getEditKuliner: async (req, res) => {
    try {
      const kuliner = await Kuliner.findById(req.params.id);
      const kawasan = await Kawasan.find();
      res.render("kuliner/editKuliner", { kuliner, kawasan });
    } catch (error) {
      console.error("Error getEditKuliner:", error);
      res.status(500).send("Gagal memuat form edit");
    }
  },

  updateKuliner: async (req, res) => {
    try {
      const foto = req.file ? req.file.filename : null;

      const data = {
        id_kawasan: req.body.id_kawasan,
        nama_kuliner: req.body.nama_kuliner,
        kapasitas: req.body.kapasitas || 0,
        jenis: req.body.jenis || "",
        rating: req.body.rating || 0,
        telepon: req.body.telepon || "",
        deskripsi: req.body.deskripsi || "",
        alamat: req.body.alamat || "",
      };

      if (foto) {
        // Hapus foto lama jika ada
        const kulinerLama = await Kuliner.findById(req.params.id);
        if (kulinerLama && kulinerLama.foto_kuliner) {
          const imgPath = path.join(
            __dirname,
            "../public/img/",
            kulinerLama.foto_kuliner
          );
          if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
        }
        data.foto_kuliner = foto;
      }

      await Kuliner.findByIdAndUpdate(req.params.id, data, {
        new: true,
        runValidators: true,
      });
      res.redirect("/kuliner");
    } catch (error) {
      console.error("Error updateKuliner:", error);
      res.status(500).send("Gagal update: " + error.message);
    }
  },

  deleteKuliner: async (req, res) => {
    try {
      const kuliner = await Kuliner.findById(req.params.id);

      if (kuliner && kuliner.foto_kuliner) {
        const imgPath = path.join(
          __dirname,
          "../public/img/",
          kuliner.foto_kuliner
        );
        if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
      }

      await Kuliner.findByIdAndDelete(req.params.id);
      res.redirect("/kuliner");
    } catch (error) {
      console.error("Error deleteKuliner:", error);
      res.status(500).send("Gagal hapus");
    }
  },

  // TAMBAH DESKRIPSI
  getTambahDeskripsi: async (req, res) => {
    try {
      const kuliner = await Kuliner.findById(req.params.id).populate(
        "id_kawasan"
      );
      const kawasan = await Kawasan.find();

      if (!kuliner) {
        return res.status(404).send("Data kuliner tidak ditemukan");
      }

      res.render("kuliner/tambahDeskripsiKuliner", {
        kuliner,
        kawasan,
      });
    } catch (error) {
      console.error("Error getTambahDeskripsi:", error);
      res.status(500).send("Gagal memuat form tambah deskripsi");
    }
  },

  postTambahDeskripsi: async (req, res) => {
    try {
      const foto = req.file ? req.file.filename : null;

      const updateData = {
        deskripsi: req.body.deskripsi || "",
        telepon: req.body.telepon || "",
        alamat: req.body.alamat || "",
        jenis: req.body.jenis || "",
        kapasitas: req.body.kapasitas || 0,
        rating: req.body.rating || 0,
      };

      if (foto) {
        const kulinerLama = await Kuliner.findById(req.params.id);
        if (kulinerLama && kulinerLama.foto_kuliner) {
          const imgPath = path.join(
            __dirname,
            "../public/img/",
            kulinerLama.foto_kuliner
          );
          if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
        }
        updateData.foto_kuliner = foto;
      }

      await Kuliner.findByIdAndUpdate(req.params.id, updateData, {
        new: true,
        runValidators: true,
      });

      res.redirect("/kuliner");
    } catch (error) {
      console.error("Error postTambahDeskripsi:", error);
      res.status(500).send("Gagal update deskripsi: " + error.message);
    }
  },

  // EDIT DESKRIPSI
  getEditDeskripsi: async (req, res) => {
    try {
      const kuliner = await Kuliner.findById(req.params.id).populate(
        "id_kawasan"
      );
      const kawasan = await Kawasan.find();

      if (!kuliner) {
        return res.status(404).send("Data kuliner tidak ditemukan");
      }

      res.render("kuliner/editDeskripsiKuliner", {
        kuliner,
        kawasan,
      });
    } catch (error) {
      console.error("Error getEditDeskripsi:", error);
      res.status(500).send("Gagal memuat form edit deskripsi");
    }
  },

  updateDeskripsi: async (req, res) => {
    try {
      const foto = req.file ? req.file.filename : null;

      const updateData = {
        deskripsi: req.body.deskripsi || "",
        telepon: req.body.telepon || "",
        alamat: req.body.alamat || "",
        jenis: req.body.jenis || "",
        kapasitas: req.body.kapasitas || 0,
        rating: req.body.rating || 0,
      };

      if (foto) {
        const kulinerLama = await Kuliner.findById(req.params.id);
        if (kulinerLama && kulinerLama.foto_kuliner) {
          const imgPath = path.join(
            __dirname,
            "../public/img/",
            kulinerLama.foto_kuliner
          );
          if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
        }
        updateData.foto_kuliner = foto;
      }

      await Kuliner.findByIdAndUpdate(req.params.id, updateData, {
        new: true,
        runValidators: true,
      });

      res.redirect("/kuliner");
    } catch (error) {
      console.error("Error updateDeskripsi:", error);
      res.status(500).send("Gagal update deskripsi: " + error.message);
    }
  },
};

module.exports = kulinerController;
