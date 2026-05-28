const Alert = require('../models/Alert');

/**
 * GET /api/alerts?status=all|active|acknowledged
 * Returns alerts filtered by acknowledgement status.
 */
const getAlerts = async (req, res, next) => {
  try {
    const status = req.query.status || 'all';

    let filter = {};
    if (status === 'active') filter = { acknowledged: false };
    else if (status === 'acknowledged') filter = { acknowledged: true };

    const alerts = await Alert.find(filter).sort({ timestamp: -1 });
    res.json({ success: true, data: alerts });
  } catch (err) {
    next(new Error(`getAlerts failed: ${err.message}`));
  }
};

const LOCATION_MAP = {
  classroom_101: 'Classroom 101',
  lab_202:       'Lab 202',
  library:       'Library',
  office:        'Office',
  workshop:      'Workshop',
};

/**
 * GET /api/alerts/:location
 * Returns all alerts for a specific location, newest first.
 */
const getAlertsByLocation = async (req, res, next) => {
  try {
    const locName = LOCATION_MAP[req.params.location] || req.params.location;
    const alerts = await Alert.find({
      location: locName,
    }).sort({ timestamp: -1 });

    res.json({ success: true, data: alerts });
  } catch (err) {
    next(new Error(`getAlertsByLocation failed: ${err.message}`));
  }
};


/**
 * PUT /api/alerts/:id/acknowledge
 * Marks a single alert as acknowledged and records the timestamp.
 */
const acknowledgeAlert = async (req, res, next) => {
  try {
    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      { acknowledged: true, acknowledgedAt: new Date() },
      { new: true }
    );

    if (!alert) {
      return res.status(404).json({
        success: false,
        message: `Alert not found: ${req.params.id}`,
      });
    }

    res.json({ success: true, data: alert });
  } catch (err) {
    next(new Error(`acknowledgeAlert failed: ${err.message}`));
  }
};

/**
 * DELETE /api/alerts/:id
 * Permanently removes an alert document.
 */
const deleteAlert = async (req, res, next) => {
  try {
    const alert = await Alert.findByIdAndDelete(req.params.id);

    if (!alert) {
      return res.status(404).json({
        success: false,
        message: `Alert not found: ${req.params.id}`,
      });
    }

    res.json({ success: true });
  } catch (err) {
    next(new Error(`deleteAlert failed: ${err.message}`));
  }
};

module.exports = { getAlerts, getAlertsByLocation, acknowledgeAlert, deleteAlert };
