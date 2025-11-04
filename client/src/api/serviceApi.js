import axios from "axios";

const API_URL = "http://localhost:5000/api/services";

// Add a new service
export const addService = async (serviceData, token) => {
  try {
    const res = await axios.post(`${API_URL}`, serviceData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (error) {
    console.error("Error adding service:", error);
    throw error;
  }
};
