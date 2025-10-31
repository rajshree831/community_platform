import React, { useState, useEffect } from "react";
import { addProviderService, getProviderServices } from "../api/providerApi";
import { useAuth } from "../context/AuthContext";

export default function ProviderDashboard() {
  const { currentUser } = useAuth();
  const [services, setServices] = useState([]);
  const [serviceId, setServiceId] = useState("");

  const providerId = currentUser?.P_ID || currentUser?.id;

  const fetchServices = async () => {
    if (!providerId) return;
    const data = await getProviderServices(providerId);
    setServices(data);
  };

  const handleAddService = async (e) => {
    e.preventDefault();
    if (!serviceId) return alert("Enter a service ID");
    const response = await addProviderService(providerId, serviceId);
    alert(response.message);
    fetchServices();
  };

  useEffect(() => {
    fetchServices();
  }, [providerId]);

  if (!currentUser) return <p>Please log in as a provider.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧰 Provider Dashboard</h2>
      <form onSubmit={handleAddService}>
        <input
          type="number"
          placeholder="Enter Service ID"
          value={serviceId}
          onChange={(e) => setServiceId(e.target.value)}
        />
        <button type="submit">Add Service</button>
      </form>

      <h3>Your Services</h3>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Service ID</th>
            <th>Title</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {services.length > 0 ? (
            services.map((s) => (
              <tr key={s.service_id}>
                <td>{s.service_id}</td>
                <td>{s.title}</td>
                <td>{s.price}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No services yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
