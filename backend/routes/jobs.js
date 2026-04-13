import express from 'express';
import { createJob, getJobs, updateJob, deleteJob } from '../controllers/jobController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();
router.use(protect);
router.route('/').post(createJob).get(getJobs);
router.route('/:id').put(updateJob).delete(deleteJob);
export default router;
