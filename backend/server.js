const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection (RDS)
const db = mysql.createConnection({
  host: process.env.DB_HOST,       // your RDS endpoint
  user: process.env.DB_USER,       // e.g. admin
  password: process.env.DB_PASS,   // your password
  database: process.env.DB_NAME,   // e.g. smart_opd
});

// Connect DB
db.connect((err) => {
  if (err) {
    console.error("❌ DB connection failed:", err);
  } else {
    console.log("✅ Connected to RDS");
  }
});


// ================= ROUTES =================

// Test route
app.get("/", (req, res) => {
  res.send("🚀 Smart OPD Backend Running");
});


// GET all appointments
app.get("/appointments", (req, res) => {
  const sql = "SELECT * FROM appointments";

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(result);
  });
});


// POST book appointment
app.post("/book", (req, res) => {
  const { name, email, date, time } = req.body;

  if (!name || !email || !date || !time) {
    return res.status(400).json({ error: "All fields required" });
  }

  const sql =
    "INSERT INTO appointments (name, email, date, time) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, date, time], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Insert failed" });
    }

    res.json({
      message: "✅ Appointment booked successfully",
      id: result.insertId,
    });
  });
});


// ================= SERVER =================

const PORT = 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});