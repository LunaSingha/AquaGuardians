import express from 'express';
import Report from '../models/Report.js';

const router = express.Router();

// Get all reports - NO AUTH REQUIRED
router.get('/', async (req, res) => {
  try {
    console.log('📊 Fetching all reports...');
    
    const reports = await Report.find()
      .sort({ createdAt: -1 })
      .lean();
    
    console.log(`✅ Found ${reports.length} reports`);
    
    res.json({ 
      success: true, 
      count: reports.length,
      reports 
    });
  } catch (error) {
    console.error('❌ Error fetching reports:', error);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get report by ID - NO AUTH REQUIRED
router.get('/:id', async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    
    if (!report) {
      return res.status(404).json({ error: 'Report not found' });
    }
    
    res.json({ success: true, report });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;