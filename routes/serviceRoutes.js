const express = require("express");
const router = express.Router();
const pool = require('../config/db');

// ✅ Get all available services
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM services");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching services:", err);
    res.status(500).json({ error: "Server error while fetching services" });
  }
});

// ✅ Add a new service
router.post("/", async (req, res) => {
  const { title, description, price } = req.body;
  if (!title || !price) {
    return res.status(400).json({ error: "Title and price are required" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO services (title, description, price) VALUES ($1, $2, $3) RETURNING *",
      [title, description, price]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error adding service:", err);
    res.status(500).json({ error: "Server error while adding service" });
  }
});

module.exports = router;
