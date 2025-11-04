const { query } = require('../config/db');

const Service = {
  // Add a new service
  async create({ title, description, price, availability_status, skill_id }) {
    const result = await query(
      `INSERT INTO services (title, description, price, availability_status, skill_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [title, description, price, availability_status || 'available', skill_id]
    );
    return result.rows[0];
  },

  // Link service to provider
  async addProviderService(service_id, provider_id) {
  const result = await query(
    `INSERT INTO provides (service_id, provider_id)
     VALUES ($1, $2)
     RETURNING *`,
    [service_id, provider_id]
  );
  return result.rows[0];
},


  // Add image for the service
  async addServiceImage(service_id, image_url) {
    const result = await query(
      `INSERT INTO service_images (service_id, image_url)
       VALUES ($1, $2)
       RETURNING *`,
      [service_id, image_url]
    );
    return result.rows[0];
  },

  // Get skills for a category
  async getSkillsByCategory(category_id) {
    const result = await query(
      `SELECT s.skill_id, s.skill_name 
       FROM skills s
       JOIN skill_category_map scm ON s.skill_id = scm.skill_id
       WHERE scm.category_id = $1`,
      [category_id]
    );
    return result.rows;
  },

  // Get all categories
  async getAllCategories() {
    const result = await query(`SELECT * FROM categories`);
    return result.rows;
  }
};

module.exports = Service;
