const express = require("express");
const router = express.Router();
const db = require("../config/db");
const providerController = require("../controllers/providerController");

router.get('/:P_ID/services', providerController.getProviderServices);
// get all services for a provider
router.get("/:P_ID/services", async (req, res) => {
  try {
    const { P_ID } = req.params;
    const result = await db.query(
      `SELECT s.service_id, s.title, s.description, s.price
       FROM Services s
       JOIN Provides p ON s.service_id = p.service_id
       WHERE p.P_ID = $1`,
      [P_ID]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});


router.post('/:P_ID/services', providerController.addProviderService);

// add a new service for a provider
router.post("/:P_ID/services", async (req, res) => {
  try {
    const { P_ID } = req.params;
    const { title, description, price } = req.body;

    const newService = await db.query(
      `INSERT INTO Services (title, description, price)
       VALUES ($1, $2, $3)
       RETURNING service_id`,
      [title, description, price]
    );

    const serviceId = newService.rows[0].service_id;

    await db.query(
      `INSERT INTO Provides (service_id, P_ID) VALUES ($1, $2)`,
      [serviceId, P_ID]
    );

    res.status(201).json({ message: "Service added successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;   // ← this line is essential
