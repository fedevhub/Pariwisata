const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const session = require("express-session");
require("dotenv").config();

// Koneksi MongoDB
const connectDB = require("./config/connectDb");
connectDB();

// Routes
const authRoutes = require("./routes/authRoutes");
const kawasanRoutes = require("./routes/kawasanRoutes");
const wisataRoutes = require("./routes/wisataRoutes");
const penginapanRoutes = require("./routes/penginapanRoutes");
const kulinerRoutes = require("./routes/kulinerRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const landingRoutes = require("./routes/landingRoutes");

app.use("/", landingRoutes);
// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session
app.use(
  session({
    secret: "rahasia-anda",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }, // ganti true jika pakai HTTPS
  })
);

// Static files & Views
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Session di locals
app.use((req, res, next) => {
  res.locals.session = req.session;
  next();
});


// Redirect root ke login
app.get("/", (req, res) => {
  res.redirect("/auth/login");
});

// app.use("/", publicRoutes); 

// Routes
app.use("/auth", authRoutes);
app.use("/kawasan", kawasanRoutes);
app.use("/wisata", wisataRoutes);
app.use("/penginapan", penginapanRoutes);
app.use("/kuliner", kulinerRoutes);
app.use("/dashboard", dashboardRoutes); 

// Start server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
