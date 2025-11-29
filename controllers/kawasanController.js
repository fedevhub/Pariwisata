const Kawasan = require("../models/kawasanModel");

const kawasanController = {
  getDaftarKawasan: async (req, res) => {
    try {
      const kawasan = await Kawasan.find();
      res.render("kawasan/Kawasan", { kawasan });
    } catch (error) {
      console.log(error);
      res.status(500).send("Terjadi kesalahan");
    }
  },

  getTambahKawasan: (req, res) => {
    // Kirim objek kawasan kosong supaya EJS tidak error
    res.render("kawasan/tambahKawasan", { kawasan: {} });
  },

  tambahKawasan: async (req, res) => {
    try {
      const { namaKawasan, namaProvinsi, wisata, penginapan, kuliner } =
        req.body;

      const kawasan = new Kawasan({
        nama_kawasan: namaKawasan,
        nama_provinsi: namaProvinsi,
        wisata: wisata || [],
        penginapan: penginapan || [],
        kuliner: kuliner || [],
      });

      await kawasan.save();
      res.redirect("/kawasan");
    } catch (error) {
      console.log(error);
      res.status(500).send("Gagal menambah kawasan");
    }
  },

  getEditKawasan: async (req, res) => {
    try {
      const id = req.params.id;
      const kawasan = await Kawasan.findById(id);

      res.render("kawasan/editKawasan", { kawasan });
    } catch (error) {
      console.log(error);
      res.status(500).send("Terjadi kesalahan");
    }
  },

  editKawasan: async (req, res) => {
    try {
      const id = req.params.id;
      const { namaKawasan, namaProvinsi, wisata, penginapan, kuliner } =
        req.body;

      await Kawasan.findByIdAndUpdate(id, {
        nama_kawasan: namaKawasan,
        nama_provinsi: namaProvinsi,
        wisata: wisata || [],
        penginapan: penginapan || [],
        kuliner: kuliner || [],
      });

      res.redirect("/kawasan");
    } catch (error) {
      console.log(error);
      res.status(500).send("Gagal mengedit kawasan");
    }
  },

  deleteKawasan: async (req, res) => {
    try {
      const id = req.params.id;
      await Kawasan.findByIdAndDelete(id);
      res.redirect("/kawasan");
    } catch (error) {
      console.log(error);
      res.status(500).send("Gagal menghapus kawasan");
    }
  },
};

module.exports = kawasanController;
