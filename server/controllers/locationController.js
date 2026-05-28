const Location = require('../models/Location');

/**
 * GET /api/locations
 * Returns all active locations sorted alphabetically by name.
 */
const getLocations = async (req, res, next) => {
  try {
    const locations = await Location.find({ active: true }).sort({ name: 1 });
    res.json({ success: true, data: locations });
  } catch (err) {
    next(new Error(`getLocations failed: ${err.message}`));
  }
};

module.exports = { getLocations };
