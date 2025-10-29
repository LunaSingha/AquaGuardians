import express from 'express';
import Report from '../models/Report.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All these routes require authentication
router.get('/', protect, async (req, res) => {
  // ... your code
});

router.post('/submit', protect, async (req, res) => {
  // ... your code
});

export default router;