require("dotenv").config();
const express = require("express");
const session = require("express-session");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const ProductRoutes = require("./routes/ProductRoutes");

const authRoutes = require("./routes/authroutes");

const app = express();

// Database
connectDB();

// Middlewares
app.use(express.json());
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

// Serve frontend static files
app.use(express.static(path.join(__dirname, "../Frontend")));

app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false,
  })
);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", ProductRoutes);

// For any other route that isn't an API, return the frontend index (SPA fallback)
app.use((req, res, next) => {
  if (req.path.startsWith("/api")) return next();
  res.sendFile(path.join(__dirname, "../Frontend/index.html"));
});

// Server start
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
