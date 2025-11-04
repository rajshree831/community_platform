const Service = require('../models/service');

// Get all categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Service.getAllCategories();
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
};

// Get skills for a category
exports.getSkills = async (req, res) => {
  try {
    const { category_id } = req.params;
    const skills = await Service.getSkillsByCategory(category_id);
    res.json(skills);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
};

// Add a new service (provider-side)
exports.addService = async (req, res) => {
  try {
    const provider_id = req.user.id; // from auth middleware
    const { title, description, price, availability_status, skill_id, image_url } = req.body;

    if (!title || !skill_id) {
      return res.status(400).json({ message: 'Title and skill are required' });
    }

    // 1. Create the service
    const service = await Service.create({ title, description, price, availability_status, skill_id });

    // 2. Link service to provider
    await Service.addProviderService(service.service_id, provider_id);

    // 3. Add image if provided
    if (image_url) {
      await Service.addServiceImage(service.service_id, image_url);
    }

    res.status(201).json({ message: 'Service added successfully', service });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
};