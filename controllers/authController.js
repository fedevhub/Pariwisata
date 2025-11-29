const User = require("../models/userModel");
const bcrypt = require("bcrypt");

const authController = {
  getRegister: (req, res) => {
    res.render("admin/register");
  },

  getLogin: (req, res) => {
    res.render("admin/login");
  },

  register: async (req, res) => {
    try {
      const { nama, username, password } = req.body;

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = new User({
        nama_user: nama,
        username,
        password: hashedPassword,
        role: "admin",
      });

      await user.save();
      res.redirect("admin/auth/login");
    } catch (error) {
      console.error("Error saat register:", error);
      res.status(500).send("Terjadi kesalahan saat registrasi");
    }
  },

  login: async (req, res) => {
      try {
        const { username, password } = req.body;
  
        const user = await User.findOne({ username });
        if (!user) {
          return res.status(401).send("Username atau password salah");
        }
  
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          return res.status(401).send("Username atau password salah");
        }
  
        req.session.user = {
          id: user._id,
          username: user.username,
          nama: user.nama_user,
          role: user.role,
        };
  
        console.log("Login sukses:", req.session.user);
  
        res.redirect('/dashboard');
      } catch (error) {
        console.error("Error saat login:", error);
        res.status(500).send("Terjadi kesalahan saat login");
      }
    },

    logout: (req, res) => {
      req.session.destroy();
      res.redirect('/auth/login');
    }
};

module.exports = authController;
