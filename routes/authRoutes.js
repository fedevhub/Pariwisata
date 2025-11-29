const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const kawasanController = require("../controllers/kawasanController");

router.get("/register", authController.getRegister);

router.get("/login", authController.getLogin);

router.post("/register", authController.register);

router.post("/login", authController.login);

router.get("/logout", authController.logout);
module.exports = router;