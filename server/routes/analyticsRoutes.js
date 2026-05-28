const router = require('express').Router();
const { getSummary, getAnalytics } = require('../controllers/analyticsController');

// /summary MUST be declared before /:location — otherwise Express matches
// the literal string "summary" as the :location param value.
router.get('/summary', getSummary);
router.get('/:location', getAnalytics);

module.exports = router;
