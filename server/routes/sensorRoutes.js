const router = require('express').Router();
const {
  getCurrentReading,
  getAllCurrent,
  getHistory,
  addReading,
} = require('../controllers/sensorController');

router.get('/all', getAllCurrent);
router.get('/current/:location', getCurrentReading);
router.get('/history/:location', getHistory);
router.post('/reading', addReading);

module.exports = router;
