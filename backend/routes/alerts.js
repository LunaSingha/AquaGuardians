import express from 'express';
import Alert from '../models/Alert.js';

const router = express.Router();

// Get active alerts - NO AUTH REQUIRED
router.get('/active', async (req, res) => {
  try {
    console.log('🚨 Fetching active alerts...');
    
    const alerts = await Alert.find({ status: 'active' })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();
    
    console.log(`✅ Found ${alerts.length} active alerts`);
    
    res.json({ 
      success: true, 
      alerts 
    });
  } catch (error) {
    console.error('❌ Error fetching alerts:', error);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

export default router;