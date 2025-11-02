const pool = require('../config/db');

// ✅ Get all services for a provider
exports.getProviderServices = async (req, res) => {
  const { P_ID } = req.params;

  try {
    const result = await pool.query(
      `SELECT s.service_id, s.title, s.description, s.price, s.availability_status
       FROM Services s
       JOIN Provides p ON s.service_id = p.service_id
       WHERE p.P_ID = $1`,
      [P_ID]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching provider services:", err);
    res.status(500).json({ error: "Error fetching services" });
  }
};

// ✅ Add a new service for a provider
exports.addProviderService = async (req, res) => {
  const { P_ID } = req.params;
  const { title, description, price, availability_status } = req.body;

  try {
    await pool.query('BEGIN');

    // Step 1: Insert into Services
    const serviceResult = await pool.query(
      `INSERT INTO Services (title, description, price, availability_status)
       VALUES ($1, $2, $3, $4)
       RETURNING service_id`,
      [title, description, price, availability_status]
    );

    const serviceId = serviceResult.rows[0].service_id;

    // Step 2: Link in Provides table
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
