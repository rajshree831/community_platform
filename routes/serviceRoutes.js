const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// ✅ Get all services (with optional filters)
router.get("/", async (req, res) => {
  try {
    const { category, skill } = req.query;

    let query = `
      SELECT 
        s.service_id,
        s.title,
        s.description,
        s.price,
        s.availability_status,
        sk.skill_name,
        c.category_name,
        p.name AS provider_name,
        si.image_url
      FROM services s
      LEFT JOIN skills sk ON s.skill_id = sk.skill_id
      LEFT JOIN skill_category_map scm ON sk.skill_id = scm.skill_id
      LEFT JOIN categories c ON scm.category_id = c.category_id
      LEFT JOIN provides pr ON s.service_id = pr.service_id
      LEFT JOIN providers p ON pr.provider_id = p.p_id
      LEFT JOIN service_images si ON s.service_id = si.service_id
      WHERE s.availability_status = 'available'
    `;

    const params = [];

    if (category) {
      query += ` AND LOWER(c.category_name) = LOWER($${params.length + 1})`;
      params.push(category);
    }

    if (skill) {
      query += ` AND LOWER(sk.skill_name) = LOWER($${params.length + 1})`;
      params.push(skill);
    }

    const result = await pool.query(query, params);

    // ✅ Optional: Group multiple images for a service into an array
    const services = result.rows.reduce((acc, row) => {
      let existing = acc.find(s => s.service_id === row.service_id);
      if (existing) {
        if (row.image_url) existing.images.push(row.image_url);
      } else {
        acc.push({
          service_id: row.service_id,
          title: row.title,
          description: row.description,
          price: row.price,
          availability_status: row.availability_status,
          skill_name: row.skill_name,
          category_name: row.category_name,
          provider_name: row.provider_name,
          images: row.image_url ? [row.image_url] : []
        });
      }
      return acc;
    }, []);

    res.json(services);

  } catch (err) {
    console.error("Error fetching services:", err);
    res.status(500).json({ error: "Server error while fetching services" });
  }
});

// ✅ Add a new service
router.post("/", async (req, res) => {
  const { title, description, price, skill_id } = req.body;
  if (!title || !price || !skill_id) {
    return res
      .status(400)
      .json({ error: "Title, price, and skill_id are required" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO services (title, description, price, skill_id) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, description, price, skill_id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error adding service:", err);
    res.status(500).json({ error: "Server error while adding service" });
  }
});

module.exports = router;
