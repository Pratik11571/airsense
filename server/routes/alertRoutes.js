const router = require('express').Router();
const {
  getAlerts,
  getAlertsByLocation,
  acknowledgeAlert,
  deleteAlert,
} = require('../controllers/alertController');

router.get('/', getAlerts);
router.get('/:location', getAlertsByLocation);
router.put('/:id/acknowledge', acknowledgeAlert);
router.delete('/:id', deleteAlert);

module.exports = router;
