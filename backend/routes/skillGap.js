// routes/skillGap.js
import express from 'express';
import { analyze } from '../controllers/skillGapController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();
router.post('/analyze', protect, analyze);
export default router;
