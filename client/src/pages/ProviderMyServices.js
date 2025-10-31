import React, { useEffect, useState } from "react";
import { getProviderServices } from "../api/providerApi";
import { useAuth } from "../context/AuthContext";

export default function MyServicesPage() {
  const { currentUser } = useAuth();
  const [services, setServices] = useState([]);

  const fetchServices = async () => {
    const data = await getProviderServices(currentUser.id);
    setServices(data);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧰 My Services</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Service ID</th>
            <th>Title</th>
            <th>Price</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {services.length > 0 ? (
            services.map((s) => (
              <tr key={s.service_id}>
                <td>{s.service_id}</td>
                <td>{s.title}</td>
                <td>{s.price}</td>
                <td>{s.availability_status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No services yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
