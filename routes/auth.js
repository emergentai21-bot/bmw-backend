const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { usersDb, testDriveDb } = require("../db");

// =====================
// REGISTER
router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
        return res.json({ message: "All fields required ❌" });

    try {
        const checkSql = "SELECT * FROM users WHERE email = ?";
        usersDb.query(checkSql, [email], async (err, results) => {
            if (err) return res.json({ message: "Database error ❌" });

            if (results.length > 0)
                return res.json({ message: "Email already registered ❌" });

            const hashedPassword = await bcrypt.hash(password, 10);

            const insertSql =
                "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
            usersDb.query(insertSql, [name, email, hashedPassword], (err) => {
                if (err) return res.json({ message: "Registration failed ❌" });

                res.json({ message: "Registered Successfully ✅" });
            });
        });
    } catch (error) {
        res.json({ message: "Server error ❌" });
    }
});

// =====================
// LOGIN
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password)
        return res.json({ message: "All fields required ❌" });

    const sql = "SELECT * FROM users WHERE email = ?";
    usersDb.query(sql, [email], async (err, results) => {
        if (err) return res.json({ message: "DB error ❌" });

        if (results.length === 0)
            return res.json({ message: "Invalid credentials ❌" });

        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) return res.json({ message: "Invalid credentials ❌" });

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({ message: "Login successful ✅", token, name: user.name });
    });
});

// =====================
// TEST DRIVE
router.post("/test-drive", (req, res) => {
    const { name, email, phone, test_date } = req.body;

    if (!name || !email || !phone || !test_date)
        return res.json({ message: "All fields are required ❌" });

    const sql =
        "INSERT INTO test_drive (name, email, phone, test_date) VALUES (?, ?, ?, ?)";

    testDriveDb.query(sql, [name, email, phone, test_date], (err) => {
        if (err) {
            console.error("🔥 Test Drive DB Error:", err);
            return res.json({ message: "Submission failed ❌" });
        }

        res.json({ message: "Test drive request success ✅" });
    });
});

module.exports = router;
