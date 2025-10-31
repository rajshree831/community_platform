const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

// ✅ Create a new booking
router.post('/', bookingController.createBooking);

// ✅ Get all bookings for a specific customer
router.get('/customer/:C_ID', bookingController.getCustomerBookings);

// ✅ Get all bookings for a specific provider
router.get('/provider/:P_ID', bookingController.getProviderBookings);

module.exports = router;
