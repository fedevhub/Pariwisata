const Wisata = require("../models/wisataModel");
const Kawasan = require("../models/kawasanModel");
const fs = require("fs");
const path = require("path");

const wisataController = {
  getDaftarWisata: async (req, res) => {
    try {
      const wisata = await Wisata.find().populate("id_kawasan");
      res.render("wisata/daftarWisata", { wisata });
    } catch (err) {
      console.error("Error getDaftarWisata:", err);
      res.status(500).send("Gagal ambil data");
    }
  },

  getTambahWisata: async (req, res) => {
    try {
      const kawasan = await Kawasan.find();
      res.render("wisata/tambahWisata", { kawasan });
    } catch (err) {
      console.error("Error getTambahWisata:", err);
      res.status(500).send("Gagal memuat form tambah wisata");
    }
  },

  tambahWisata: async (req, res) => {
    try {
      const foto = req.file ? req.file.filename : null;
      const {
        id_kawasan,
        nama_wisata,
        jenis,
        harga,
        rating,
        deskripsi,
        telepon,
        alamat,
      } = req.body;

      await Wisata.create({
        id_kawasan,
        nama_wisata,
        jenis,
        harga: harga || null,
        rating: rating || null,
        deskripsi: deskripsi || "",
        telepon: telepon || "",
        alamat: alamat || "",
        foto_wisata: foto,
      });

      res.redirect("/wisata");
    } catch (err) {
      console.error("Error tambahWisata:", err);
      res.status(500).send("Gagal tambah wisata: " + err.message);
    }
  },

  getEditWisata: async (req, res) => {
    try {
      const wisata = await Wisata.findById(req.params.id);
      const kawasan = await Kawasan.find();

      if (!wisata) {
        return res.status(404).send("Data wisata tidak ditemukan");
      }

      res.render("wisata/editWisata", { wisata, kawasan });
    } catch (err) {
      console.error("Error getEditWisata:", err);
      res.status(500).send("Gagal memuat form edit");
    }
  },

  updateWisata: async (req, res) => {
    try {
      const foto = req.file ? req.file.filename : null;

      // Ambil data lama dulu
      const wisataLama = await Wisata.findById(req.params.id);
      if (!wisataLama) {
        return res.status(404).send("Data tidak ditemukan");
      }

      const data = {
        id_kawasan: req.body.id_kawasan ?? wisataLama.id_kawasan,
        nama_wisata: req.body.nama_wisata ?? wisataLama.nama_wisata,
        jenis: req.body.jenis ?? wisataLama.jenis,
        harga: req.body.harga ?? wisataLama.harga,
        rating: req.body.rating ?? wisataLama.rating,
        deskripsi: req.body.deskripsi
          ? req.body.deskripsi
          : wisataLama.deskripsi,
        telepon: req.body.telepon ? req.body.telepon : wisataLama.telepon,
        alamat: req.body.alamat ? req.body.alamat : wisataLama.alamat,
      };

      // Jika ganti foto, hapus foto lama
      if (foto) {
        if (wisataLama.foto_wisata) {
          const imgPath = path.join(
            __dirname,
            "../public/img/",
            wisataLama.foto_wisata
          );
          if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
        }
        data.foto_wisata = foto;
      }

      await Wisata.findByIdAndUpdate(req.params.id, data, {
        new: true,
        runValidators: true,
      });
      res.redirect("/wisata");
    } catch (err) {
      console.error("Error updateWisata:", err);
      res.status(500).send("Gagal update: " + err.message);
    }
  },

  deleteWisata: async (req, res) => {
    try {
      const wisata = await Wisata.findById(req.params.id);

      if (wisata && wisata.foto_wisata) {
        const imgPath = path.join(
          __dirname,
          "../public/img/",
          wisata.foto_wisata
        );
        if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
      }

      await Wisata.findByIdAndDelete(req.params.id);
      res.redirect("/wisata");
    } catch (err) {
      console.error("Error deleteWisata:", err);
      res.status(500).send("Gagal hapus");
    }
  },

  getDetailWisata: async (req, res) => {
    try {
      const id = req.params.id;
      const wisata = await Wisata.findById(id).populate("id_kawasan");

      if (!wisata) {
        return res.status(404).send("Data wisata tidak ditemukan");
      }

      res.render("wisata/detailModal", {
        data: wisata,
        layout: false,
      });
    } catch (error) {
      console.error("Error getDetailWisata:", error);
      res.status(500).send("Terjadi kesalahan saat mengambil detail wisata");
    }
  },

  // EDIT DESKRIPSI
  getEditDeskripsi: async (req, res) => {
    try {
      const wisata = await Wisata.findById(req.params.id);
      const kawasan = await Kawasan.find();

      if (!wisata) {
        return res.status(404).send("Data wisata tidak ditemukan");
      }

      res.render("wisata/editDeskripsi", { wisata, kawasan });
    } catch (err) {
      console.error("Error getEditDeskripsi:", err);
      res.status(500).send("Gagal memuat form edit deskripsi");
    }
  },

  updateDeskripsi: async (req, res) => {
    try {
      const foto = req.file ? req.file.filename : null;
      const wisataLama = await Wisata.findById(req.params.id);

      if (!wisataLama) {
        return res.status(404).send("Data tidak ditemukan");
      }

      const updateData = {
        deskripsi: req.body.deskripsi
          ? req.body.deskripsi
          : wisataLama.deskripsi,
        jenis: req.body.jenis ? req.body.jenis : wisataLama.jenis,
        telepon: req.body.telepon ? req.body.telepon : wisataLama.telepon,
        alamat: req.body.alamat ? req.body.alamat : wisataLama.alamat,
      };

      if (foto) {
        if (wisataLama.foto_wisata) {
          const imgPath = path.join(
            __dirname,
            "../public/img/",
            wisataLama.foto_wisata
          );
          if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
        }
        updateData.foto_wisata = foto;
      }

      await Wisata.findByIdAndUpdate(req.params.id, updateData, {
        new: true,
        runValidators: true,
      });

      res.redirect("/wisata");
    } catch (err) {
      console.error("Error updateDeskripsi:", err);
      res.status(500).send("Gagal update deskripsi: " + err.message);
    }
  },

  // TAMBAH DESKRIPSI
  getTambahDeskripsi: async (req, res) => {
    try {
      const wisata = await Wisata.findById(req.params.id);
      const kawasan = await Kawasan.find();

      if (!wisata) {
        return res.status(404).send("Data wisata tidak ditemukan");
      }

      res.render("wisata/tambahDeskripsi", { wisata, kawasan });
    } catch (err) {
      console.error("Error getTambahDeskripsi:", err);
      res.status(500).send("Gagal memuat form tambah deskripsi");
    }
  },

  postTambahDeskripsi: async (req, res) => {
    try {
      const foto = req.file ? req.file.filename : null;
      const wisataLama = await Wisata.findById(req.params.id);

      if (!wisataLama) {
        return res.status(404).send("Data tidak ditemukan");
      }

      const updateData = {
        deskripsi: req.body.deskripsi
          ? req.body.deskripsi
          : wisataLama.deskripsi,
        jenis: req.body.jenis ? req.body.jenis : wisataLama.jenis,
        telepon: req.body.telepon ? req.body.telepon : wisataLama.telepon,
        alamat: req.body.alamat ? req.body.alamat : wisataLama.alamat,
      };

      if (foto) {
        if (wisataLama.foto_wisata) {
          const imgPath = path.join(
            __dirname,
            "../public/img/",
            wisataLama.foto_wisata
          );
          if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
        }
        updateData.foto_wisata = foto;
      }

      await Wisata.findByIdAndUpdate(req.params.id, updateData, {
        new: true,
        runValidators: true,
      });

      res.redirect("/wisata");
    } catch (err) {
      console.error("Error postTambahDeskripsi:", err);
      res.status(500).send("Gagal update deskripsi: " + err.message);
    }
  },
};

module.exports = wisataController;
