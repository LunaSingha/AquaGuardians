// backend/services/alertService.js
// Simplified Alert Service - Email + Firebase Realtime Database

import nodemailer from 'nodemailer';

// Configure SMTP (Gmail)
let transporter = null;
if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
  console.log('✅ Email service configured');
} else {
  console.log('⚠️ Email not configured (optional for demo)');
}

/**
 * Send email alert for high-risk water quality reports
 */
export async function sendAlertEmail(location, prediction) {
  if (!transporter) {
    console.log('⚠️ Email service not configured, skipping email alert');
    return false;
  }

  const emailContent = generateEmailHTML(location, prediction);
  const subject = `🚨 ${prediction.risk_level} Risk Alert - ${location.area}`;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.HEALTH_OFFICER_EMAIL || 'healthofficer@example.com',
      subject: subject,
      html: emailContent
    });
    console.log('✅ Alert email sent successfully');
    return true;
  } catch (error) {
    console.error('❌ Failed to send email:', error.message);
    return false;
  }
}

/**
 * Generate HTML email content
 */
function generateEmailHTML(location, prediction) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { 
          font-family: Arial, sans-serif; 
          line-height: 1.6; 
          color: #333; 
          margin: 0;
          padding: 0;
        }
        .container { 
          max-width: 600px; 
          margin: 20px auto; 
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .header { 
          background: ${prediction.color || '#D32F2F'}; 
          color: white; 
          padding: 30px 20px;
          text-align: center;
        }
        .header h2 {
          margin: 0;
          font-size: 24px;
        }
        .content { 
          padding: 30px 20px;
        }
        .risk-badge { 
          display: inline-block; 
          padding: 8px 20px; 
          background: ${prediction.color || '#D32F2F'}; 
          color: white; 
          border-radius: 25px; 
          font-weight: bold;
          font-size: 16px;
        }
        .info-box { 
          background: #f5f5f5; 
          padding: 20px; 
          margin: 15px 0; 
          border-left: 5px solid ${prediction.color || '#D32F2F'};
          border-radius: 4px;
        }
        .info-box p {
          margin: 8px 0;
        }
        h3 {
          color: #333;
          margin-top: 25px;
          margin-bottom: 15px;
        }
        ul { 
          padding-left: 25px;
          margin: 10px 0;
        }
        ul li {
          margin: 8px 0;
          line-height: 1.6;
        }
        .warning-box {
          background: #fff3cd;
          border-left: 5px solid #ffc107;
          padding: 15px;
          margin: 20px 0;
          border-radius: 4px;
        }
        .footer { 
          text-align: center; 
          color: #666; 
          font-size: 12px; 
          padding: 20px;
          background: #f9f9f9;
          border-top: 1px solid #eee;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>⚠️ Water Quality Alert</h2>
          <p style="margin: 5px 0 0 0; opacity: 0.9;">Aqua Guardians Monitoring System</p>
        </div>
        
        <div class="content">
          <div class="info-box">
            <p><strong>Risk Level:</strong> <span class="risk-badge">${prediction.risk_level}</span></p>
            <p><strong>📍 Location:</strong> ${location.area}</p>
            ${location.lat && location.lng ? `<p><strong>🗺️ Coordinates:</strong> ${location.lat}, ${location.lng}</p>` : ''}
            <p><strong>📊 Risk Score:</strong> ${prediction.risk_score}/100</p>
            <p><strong>🦠 Outbreak Probability:</strong> ${(prediction.outbreak_probability * 100).toFixed(1)}%</p>
          </div>

          <h3>⚠️ Risk Factors Identified:</h3>
          <ul>
            ${(prediction.risk_factors || ['No specific risk factors identified']).map(factor => `<li>${factor}</li>`).join('')}
          </ul>

          <h3>📋 Recommended Actions:</h3>
          <ul>
            ${(prediction.recommendations || ['Monitor the situation closely']).map(rec => `<li>${rec}</li>`).join('')}
          </ul>

          <div class="warning-box">
            <strong>⏰ Immediate Actions Required:</strong>
            <p style="margin: 10px 0 0 0;">Please verify this report and take necessary preventive measures to protect the community health.</p>
          </div>
        </div>
        
        <div class="footer">
          <p><strong>Aqua Guardians</strong> - Smart Community Health Monitoring System</p>
          <p>Alert Generated: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
          <p style="margin-top: 10px; color: #999;">This is an automated alert. Please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Store alert in Firebase Realtime Database
 */
export async function storeFirebaseAlert(reportId, location, prediction) {
  try {
    const { db } = await import('../config/firebase.js');
    
    if (!db) {
      console.log('⚠️ Firebase not configured, skipping Firebase storage');
      return false;
    }

    const alertRef = db.ref('alerts');
    const newAlert = {
      reportId: reportId.toString(),
      location: location,
      riskLevel: prediction.risk_level,
      riskScore: prediction.risk_score,
      outbreakProbability: prediction.outbreak_probability,
      recommendations: prediction.recommendations || [],
      riskFactors: prediction.risk_factors || [],
      timestamp: Date.now(),
      status: 'active',
      createdAt: new Date().toISOString()
    };

    await alertRef.push(newAlert);
    console.log('✅ Alert stored in Firebase Realtime Database');
    return true;
  } catch (error) {
    console.error('❌ Firebase storage error:', error.message);
    return false;
  }
}

/**
 * Store in-app notification for user
 */
export async function createInAppNotification(userId, message, riskLevel) {
  try {
    const { db } = await import('../config/firebase.js');
    
    if (!db) {
      console.log('⚠️ Firebase not configured, skipping notification');
      return false;
    }

    const notificationRef = db.ref(`notifications/${userId}`);
    const notification = {
      message: message,
      riskLevel: riskLevel,
      read: false,
      timestamp: Date.now(),
      createdAt: new Date().toISOString()
    };

    await notificationRef.push(notification);
    console.log('✅ In-app notification created');
    return true;
  } catch (error) {
    console.error('❌ Notification creation error:', error.message);
    return false;
  }
}

/**
 * Complete alert workflow - Email + Firebase + In-App Notifications
 */
export async function triggerCompleteAlert(reportId, location, prediction, userId = null) {
  console.log(`🔔 Triggering alert system for report ${reportId}`);
  
  const results = {
    email: false,
    firebase: false,
    notification: false
  };

  // 1. Send email alert
  try {
    results.email = await sendAlertEmail(location, prediction);
  } catch (error) {
    console.error('Email alert failed:', error.message);
  }

  // 2. Store in Firebase Realtime Database
  try {
    results.firebase = await storeFirebaseAlert(reportId, location, prediction);
  } catch (error) {
    console.error('Firebase storage failed:', error.message);
  }

  // 3. Create in-app notification
  if (userId) {
    try {
      const message = `${prediction.risk_level} risk detected in ${location.area}. Please take immediate action.`;
      results.notification = await createInAppNotification(userId, message, prediction.risk_level);
    } catch (error) {
      console.error('In-app notification failed:', error.message);
    }
  }

  console.log('Alert workflow completed:', results);
  return results;
}

/**
 * Test email configuration
 */
export async function testEmailConfig() {
  if (!transporter) {
    return { success: false, message: 'Email not configured' };
  }

  try {
    await transporter.verify();
    return { success: true, message: 'Email configuration is valid' };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

/**
 * Get active alerts from Firebase
 */
export async function getActiveAlerts(limit = 10) {
  try {
    const { db } = await import('../config/firebase.js');
    
    if (!db) {
      return [];
    }

    const alertsRef = db.ref('alerts');
    const snapshot = await alertsRef
      .orderByChild('status')
      .equalTo('active')
      .limitToLast(limit)
      .once('value');
    
    const alerts = [];
    snapshot.forEach((child) => {
      alerts.push({
        id: child.key,
        ...child.val()
      });
    });

    return alerts.reverse(); // Most recent first
  } catch (error) {
    console.error('❌ Error fetching alerts:', error.message);
    return [];
  }
}