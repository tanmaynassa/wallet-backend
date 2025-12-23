const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");

// load environment variables
dotenv.config();

const app = express();

// allow JSON requests
app.use(express.json());

app.use((req, res, next) => {
  console.log("INCOMING REQUEST:", req.method, req.url);
  next();
});

// connect to database
connectDB();

// test route
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// start server
const PORT = process.env.PORT || 5000;

const authRoutes = require("./src/routes/authRoutes");

app.use("/api/auth", authRoutes);

const walletRoutes = require("./src/routes/walletRoutes");
app.use("/api/wallet", walletRoutes);


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
