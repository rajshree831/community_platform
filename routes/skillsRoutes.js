const express = require("express");
const router = express.Router();
const pool = require("../config/db");

router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM skills ORDER BY skill_name ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Error fetching skills" });
  }
});

module.exports = router;
