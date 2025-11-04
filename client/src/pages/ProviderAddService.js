import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addService } from "../api/serviceApi";
import { useAuth } from "../context/AuthContext";

const ProviderAddService = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    availability_status: "available",
    skill_id: "",
    image_url: "",
  });

  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await addService(form, currentUser.token);
      alert("Service added successfully!");
      navigate("/provider/my-services");
    } catch (error) {
      console.error(error);
      alert("Failed to add service. Check console for details.");
    }
  };

  return (
    <div className="container">
      <h2>Add a New Service</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Service Title"
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />
        <input
          name="price"
          placeholder="Price"
          type="number"
          onChange={handleChange}
        />
        <input
          name="skill_id"
          placeholder="Skill ID"
          onChange={handleChange}
          required
        />
        <input
          name="image_url"
          placeholder="Image URL"
          onChange={handleChange}
        />
        <select name="availability_status" onChange={handleChange}>
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>
        <button type="submit">Add Service</button>
      </form>
    </div>
  );
};

export default ProviderAddService;
