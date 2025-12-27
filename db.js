// Load environment variables from .env
require('dotenv').config();
const mysql = require('mysql2');

// =========================
// Connection for login/signup (bmw_db)
const usersDb = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: "bmw_db"
});

// =========================
// Connection for test drive submissions (test_drive)
const testDriveDb = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: "test_drive"
});

// =========================
// Connect users DB
usersDb.connect((err) => {
    if (err) console.error("❌ Users DB connection failed:", err);
    else console.log("✅ Connected to users DB (bmw_db)");
});

// =========================
// Connect test drive DB
testDriveDb.connect((err) => {
    if (err) console.error("❌ Test Drive DB connection failed:", err);
    else console.log("✅ Connected to Test Drive DB (test_drive)");
});

// Export both connections
module.exports = { usersDb, testDriveDb };
