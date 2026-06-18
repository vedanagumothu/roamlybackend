require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const {globalLimiter} = require("./middleware/rateLimiter");

const connection = require("./config/db");

const tripRoutes = require("./routes/tripRoutes");
const aiRoutes = require("./routes/airoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(helmet());
app.use(globalLimiter);

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/trips",tripRoutes);
app.use("/api/ai",aiRoutes);


connection();

app.get("/", (req, res) => {
  res.send("Roamly Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});