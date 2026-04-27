require("dotenv").config();
const dns = require("node:dns");
dns.setServers(["1.1.1.1", "1.0.0.1"]);

const express = require("express");
const app = express();
const PORT = process.env.PORT || 8080;
const cors = require("cors");

const connectDB = require("./src/config/db");

const inquiryRoutes = require("./src/routes/inquiry.route");

// Middlewares
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

app.use("/inquiry", inquiryRoutes);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Backend is running" });
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});