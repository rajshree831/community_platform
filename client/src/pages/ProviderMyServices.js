import React, { useEffect, useState } from "react";
import { getProviderServices } from "../api/providerApi";
import { useAuth } from "../context/AuthContext";

export default function MyServicesPage() {
  const { currentUser } = useAuth();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchServices = async () => {
    try {
      if (!currentUser || !currentUser.id) return; // wait for user to load
      const data = await getProviderServices(currentUser.id);
      setServices(data);
    } catch (err) {
      console.error("Error fetching provider services:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, [currentUser]); // re-fetch when user changes

  if (loading) return <p>Loading your services...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧰 My Services</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Service ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Price (₹)</th>
            <th>Availability</th>
            <th>Skill ID</th>
          </tr>
        </thead>
        <tbody>
          {services.length > 0 ? (
            services.map((s) => (
              <tr key={s.service_id}>
                <td>{s.service_id}</td>
                <td>{s.title}</td>
                <td>{s.description}</td>
                <td>{s.price}</td>
                <td>{s.availability_status || "available"}</td>
                <td>{s.skill_id || "-"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No services added yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
