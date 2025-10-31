import React, { useState } from "react";
import { addProviderService } from "../api/providerApi";
import { useAuth } from "../context/AuthContext";

export default function AddServicePage() {
  const { currentUser } = useAuth();
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    availability_status: "available",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await addProviderService(currentUser.id, form);
      alert(res.message);
      setForm({ title: "", description: "", price: "", availability_status: "available" });
    } catch (err) {
      console.error("Error adding service:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>➕ Add New Service</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
        <select name="availability_status" value={form.availability_status} onChange={handleChange}>
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>
        <button type="submit">Add Service</button>
      </form>
    </div>
  );
}
