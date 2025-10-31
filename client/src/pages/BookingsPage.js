import React, { useEffect, useState } from "react";
import {
  getCustomerBookings,
  getProviderBookings,
  createBooking,
} from "../api/bookingApi";
import { useAuth } from "../context/AuthContext";

export default function BookingsPage() {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [serviceId, setServiceId] = useState("");

  const userId = currentUser?.id;
  const isProvider = currentUser?.type === "provider";

  const fetchBookings = async () => {
    if (!userId) return;
    try {
      let data = [];
      if (isProvider) {
        data = await getProviderBookings(userId);
      } else {
        data = await getCustomerBookings(userId);
      }
      setBookings(data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    if (!serviceId) return alert("Enter a service ID");
    if (!userId) return alert("Missing Customer ID — please log in again.");
    if (isProvider) return alert("Providers cannot book services.");

    try {
      const response = await createBooking(userId, serviceId);
      alert(response.message || "Booking created!");
      setServiceId("");
      fetchBookings();
    } catch (error) {
      console.error("Error creating booking:", error);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [userId, isProvider]);

  if (!currentUser) {
    return <p>Please log in to view your bookings.</p>;
  }

  return (
    <div style={containerStyle}>
      <h2 style={headerStyle}>
        {isProvider ? "📋 Bookings for Your Services" : "📅 Your Bookings"}
      </h2>

      {!isProvider && (
        <form onSubmit={handleBook} style={formStyle}>
          <input
            type="number"
            placeholder="Enter Service ID"
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            style={inputStyle}
          />
          <button type="submit" style={buttonStyle}>
            Book Service
          </button>
        </form>
      )}

      <div style={tableWrapper}>
        <table style={tableStyle}>
          <thead>
            <tr
              style={{
                backgroundColor: isProvider ? "#6610f2" : "#007bff",
                color: "#fff",
              }}
            >
              <th style={thStyle}>Booking ID</th>
              <th style={thStyle}>Service Title</th>
              {isProvider && <th style={thStyle}>Customer Name</th>}
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length > 0 ? (
              bookings.map((b) => (
                <tr key={b.booking_id} style={trStyle}>
                  <td style={tdStyle}>{b.booking_id}</td>
                  <td style={tdStyle}>{b.title}</td>
                  {isProvider && (
                    <td style={tdStyle}>{b.customer_name || "N/A"}</td>
                  )}
                  <td style={tdStyle}>
                    {new Date(b.booking_date).toLocaleDateString()}
                  </td>
                  <td style={tdStyle}>
                    <span
                      style={{
                        backgroundColor:
                          b.status === "active" ? "#28a745" : "#dc3545",
                        color: "white",
                        padding: "4px 10px",
                        borderRadius: "12px",
                        fontSize: "0.9em",
                        textTransform: "capitalize",
                      }}
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={isProvider ? "5" : "4"} style={noDataStyle}>
                  {isProvider
                    ? "No bookings have been made for your services yet."
                    : "No bookings yet."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ======== STYLES ========

const containerStyle = {
  padding: "30px",
  fontFamily: "Segoe UI, Arial, sans-serif",
  backgroundColor: "#f8f9fa",
  minHeight: "100vh",
};

const headerStyle = {
  fontSize: "1.8rem",
  marginBottom: "20px",
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

const formStyle = {
  marginBottom: "20px",
  display: "flex",
  gap: "10px",
};

const inputStyle = {
  padding: "8px 10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  flex: "1",
  maxWidth: "250px",
};

const buttonStyle = {
  padding: "8px 15px",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const tableWrapper = {
  overflowX: "auto",
  backgroundColor: "white",
  borderRadius: "8px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  textAlign: "center",
};

const thStyle = {
  padding: "12px",
  textAlign: "center",
};

const trStyle = {
  borderBottom: "1px solid #eee",
};

const tdStyle = {
  padding: "10px",
};

const noDataStyle = {
  padding: "20px",
  textAlign: "center",
  color: "#888",
};
