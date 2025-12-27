const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Load env variables
dotenv.config();

// =======================
// CREATE EXPRESS APP FIRST
// =======================
const app = express();

// =======================
// MIDDLEWARES
// =======================
app.use(cors());
app.use(express.json());

// =======================
// ROUTES
// =======================
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

// =======================
// TEST ROUTE (DEBUG)
// =======================
app.get("/test", (req, res) => {
    console.log("✅ Test route hit");
    res.send("Backend working fine");
});

// =======================
// SERVE FRONTEND (OPTIONAL)
// =======================
app.use(express.static(path.join(__dirname, "../frontend")));

// =======================
// START SERVER
// =======================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
