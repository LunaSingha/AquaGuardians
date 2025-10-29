import express from 'express';
import Report from '../models/Report.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Get dashboard analytics
router.get('/dashboard', protect, async (req, res) => {
  try {
    const totalReports = await Report.countDocuments();
    const highRiskReports = await Report.countDocuments({ risk_level: 'high' });
    
    res.json({
      success: true,
      data: {
        totalReports,
        highRiskReports,
        activeAlerts: highRiskReports,
        recentActivity: totalReports
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;