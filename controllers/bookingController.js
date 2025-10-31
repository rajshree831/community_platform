const db = require('../config/db');

// ✅ Create a new booking (Customer books a service)
exports.createBooking = async (req, res) => {
  try {
    console.log("📩 Received booking request:", req.body);

    const { C_ID, service_id } = req.body;

    if (!C_ID || !service_id) {
      console.log("⚠️ Missing C_ID or service_id");
      return res.status(400).json({ error: 'Customer ID and Service ID are required' });
    }

    const result = await db.query(
      `INSERT INTO Booking (C_ID, service_id, status)
       VALUES ($1, $2, 'active')
       RETURNING *`,
      [C_ID, service_id]
    );

    console.log("✅ Booking created successfully:", result.rows[0]);
    res.status(201).json({ message: 'Booking created successfully', booking: result.rows[0] });

  } catch (error) {
    console.error("❌ Error creating booking:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get all bookings for a specific customer
exports.getCustomerBookings = async (req, res) => {
  try {
    const { C_ID } = req.params;
    console.log(`📦 Fetching bookings for customer: ${C_ID}`);

    const result = await db.query(
      `SELECT 
         b.booking_id, 
         b.booking_date, 
         b.status, 
         s.title, 
         s.price
       FROM Booking b
       JOIN Services s ON b.service_id = s.service_id
       WHERE b.C_ID = $1
       ORDER BY b.booking_date DESC`,
      [C_ID]
    );

    console.log("✅ Customer bookings fetched:", result.rows.length);
    res.json(result.rows);

  } catch (error) {
    console.error('❌ Error fetching bookings:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// ✅ Get all bookings for a provider (services they offer)
exports.getProviderBookings = async (req, res) => {
  try {
    const { P_ID } = req.params;
    console.log(`🧾 Fetching bookings for provider: ${P_ID}`);

    const result = await db.query(
      `SELECT 
         b.booking_id, 
         b.booking_date, 
         b.status, 
         s.title, 
         c.name AS customer_name
       FROM Booking b
       JOIN Services s ON b.service_id = s.service_id
       JOIN Provides p ON s.service_id = p.service_id
       JOIN Customers c ON b.C_ID = c.C_ID
       WHERE p.P_ID = $1
       ORDER BY b.booking_date DESC`,
      [P_ID]
    );

    console.log("✅ Provider bookings fetched:", result.rows.length);
    res.json(result.rows);

  } catch (error) {
    console.error('❌ Error fetching provider bookings:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};
