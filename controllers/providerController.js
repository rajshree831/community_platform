// Add a new service for a provider
exports.addProviderService = async (req, res) => {
  const pool = require('../db');
  const { P_ID } = req.params;
  const { title, description, price, availability_status } = req.body;

  try {
    await pool.query('BEGIN');

    // 1️⃣ Insert into Services
    const serviceResult = await pool.query(
      `INSERT INTO Services (title, description, price, availability_status)
       VALUES ($1, $2, $3, $4)
       RETURNING service_id`,
      [title, description, price, availability_status]
    );

    const serviceId = serviceResult.rows[0].service_id;

    // 2️⃣ Link in Provides
    await pool.query(
      `INSERT INTO Provides (service_id, P_ID) VALUES ($1, $2)`,
      [serviceId, P_ID]
    );

    await pool.query('COMMIT');

    res.json({ message: "Service added successfully", service_id: serviceId });
  } catch (err) {
    await pool.query('ROLLBACK');
    console.error("❌ Error adding provider service:", err);
    res.status(500).json({ message: "Error adding service" });
  }
};
