const Location = require("../models/location.model");

const locationController = {
  // Lấy tất cả locations
  getLocations: async (req, res) => {
    try {
      const locations = await Location.find();
      res.status(200).json(locations);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  // Tạo location mới
  createLocation: async (req, res) => {
    try {
      const location = new Location(req.body);
      const savedLocation = await location.save();
      res.status(200).json(savedLocation);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
};

module.exports = locationController;
