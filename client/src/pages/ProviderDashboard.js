import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProviderDashboard() {
  const { currentUser } = useAuth();

  return (
    <div style={{ padding: "20px" }}>
      <h2>👋 Welcome, {currentUser?.name || "Provider"}!</h2>
      <p>You are logged in as a provider.</p>

      <h3>Quick Actions</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li style={{ margin: "10px 0" }}>
          <Link to="/provider/my-services">📄 My Services</Link>
        </li>
        <li style={{ margin: "10px 0" }}>
          <Link to="/provider/add-service">➕ Add New Service</Link>
        </li>
        <li style={{ margin: "10px 0" }}>
          <Link to="/provider/bookings">📅 Manage Bookings</Link>
        </li>
      </ul>
    </div>
  );
}
