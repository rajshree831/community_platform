import axios from "axios";

const API_URL = "http://localhost:5000/api/bookings";

// ✅ Get all bookings for a customer
export const getCustomerBookings = async (customerId) => {
  try {
    const response = await axios.get(`${API_URL}/customer/${customerId}`);
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching customer bookings:", error.response?.data || error.message);
    return [];
  }
};

// ✅ Get all bookings for a provider
export const getProviderBookings = async (providerId) => {
  try {
    const response = await axios.get(`${API_URL}/provider/${providerId}`);
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching provider bookings:", error.response?.data || error.message);
    return [];
  }
};

// ✅ Create a new booking
export const createBooking = async (customerId, serviceId) => {
  try {
    const response = await axios.post(API_URL, {
      C_ID: customerId, // backend expects this
      service_id: serviceId,
    });
    return response.data;
  } catch (error) {
    console.error("❌ Error creating booking:", error.response?.data || error.message);
    return { message: "Booking failed" };
  }
};
