import express from 'express';
import Alert from '../models/Alert.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Anyone can view active alerts
router.get('/active', async (req, res) => {
  // ... your code
});

// Only health officers can create alerts
router.post('/', protect, authorize('officer', 'admin'), async (req, res) => {
  // ... your code
});

// Only health officers can dismiss alerts
router.delete('/:id', protect, authorize('officer', 'admin'), async (req, res) => {
  // ... your code
});

export default router;