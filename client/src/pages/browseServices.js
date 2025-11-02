import React, { useEffect, useState } from "react";

const BrowseServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [skills, setSkills] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    fetchServices();
    fetchFilters();
  }, []);

  const fetchServices = async (skill = "", category = "") => {
    setLoading(true);
    try {
      let url = "http://localhost:5000/api/services";
      if (skill || category) {
        url += `?skill=${skill}&category=${category}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      setServices(data);
    } catch (err) {
      console.error("Error fetching services:", err);
    }
    setLoading(false);
  };

  const fetchFilters = async () => {
    try {
      const [skillsRes, categoriesRes] = await Promise.all([
        fetch("http://localhost:5000/api/skills"),
        fetch("http://localhost:5000/api/categories")
      ]);

      setSkills(await skillsRes.json());
      setCategories(await categoriesRes.json());
    } catch (err) {
      console.error("Error fetching filters:", err);
    }
  };

  const handleFilter = () => {
    fetchServices(selectedSkill, selectedCategory);
  };

  return (
    <div className="container mt-5">
      <h2>Browse Services</h2>

      {/* Filters */}
      <div className="filters mb-4">
        <select
          value={selectedSkill}
          onChange={(e) => setSelectedSkill(e.target.value)}
          className="form-select mb-2"
        >
          <option value="">Filter by Skill</option>
          {skills.map((skill) => (
            <option key={skill.skill_id} value={skill.skill_name}>
              {skill.skill_name}
            </option>
          ))}
        </select>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="form-select mb-2"
        >
          <option value="">Filter by Category</option>
          {categories.map((cat) => (
            <option key={cat.category_id} value={cat.category_name}>
              {cat.category_name}
            </option>
          ))}
        </select>

        <button onClick={handleFilter} className="btn btn-primary">
          Apply Filters
        </button>
      </div>

      {/* Services List */}
      {loading ? (
        <p>Loading services...</p>
      ) : services.length > 0 ? (
        <div className="row">
          {services.map((s) => (
            <div key={s.service_id} className="col-md-4 mb-3">
              <div className="card p-3 shadow-sm">
                {s.images && s.images.length > 0 ? (
  <img
    src={s.images[0]}
    alt={s.title}
    className="card-img-top mb-3"
    style={{
      width: "100%",
      height: "180px",
      objectFit: "cover",
      borderRadius: "8px",
    }}
  />
) : (
  <div
    style={{
      width: "100%",
      height: "180px",
      backgroundColor: "#f0f0f0",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      borderRadius: "8px",
      marginBottom: "10px",
    }}
  >
    <span>No Image</span>
  </div>
)}

                <h5>{s.title}</h5>
                <p>{s.description}</p>
                <p><strong>Service ID:</strong> {s.service_id}</p>
                <p><strong>Price:</strong> ₹{s.price}</p>
                <p><strong>Skill:</strong> {s.skill_name}</p>
                <p><strong>Category:</strong> {s.category_name}</p>
                <p><strong>Provider:</strong> {s.provider_name || "Not assigned"}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>No services found.</p>
      )}
    </div>
  );
};

export default BrowseServices;
