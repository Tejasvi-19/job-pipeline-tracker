const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJobStats,
  createJob,
  updateJob,
  deleteJob,
} = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/stats', getJobStats);
router.route('/').get(getJobs).post(createJob);
router.route('/:id').put(updateJob).delete(deleteJob);

module.exports = router;