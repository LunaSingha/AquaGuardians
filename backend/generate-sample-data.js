// MongoDB Sample Data Generator
// File: backend/generate-sample-data.js
// Run: node generate-sample-data.js

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

// MongoDB Models
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  phone: String,
  role: String,
  createdAt: { type: Date, default: Date.now }
});

const ReportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  location: {
    area: String,
    lat: Number,
    lng: Number
  },
  ph: Number,
  turbidity: Number,
  contamination_level: Number,
  illness_reports: Number,
  symptoms: [String],
  description: String,
  risk_level: String,
  ai_prediction: {
    outbreak_probability: Number,
    risk_score: Number,
    recommendation: String
  },
  status: String,
  createdAt: { type: Date, default: Date.now }
});

const AlertSchema = new mongoose.Schema({
  title: String,
  message: String,
  severity: String,
  area: String,
  report: { type: mongoose.Schema.Types.ObjectId, ref: 'Report' },
  status: String,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);
const Report = mongoose.model('Report', ReportSchema);
const Alert = mongoose.model('Alert', AlertSchema);

// Sample Data
const sampleUsers = [
  {
    name: 'Lalthanzara',
    email: 'lalthanzara@example.com',
    password: 'password123',
    phone: '9876543210',
    role: 'officer'
  },
  {
    name: 'Ngurthankima',
    email: 'ngurthankh@example.com',
    password: 'password123',
    phone: '9876543211',
    role: 'community'
  },
  {
    name: 'Vanlalhruaii',
    email: 'vanlalhruaii@example.com',
    password: 'password123',
    phone: '9876543212',
    role: 'community'
  },
  {
    name: 'Lalrinmawia',
    email: 'lalrinmawia@example.com',
    password: 'password123',
    phone: '9876543213',
    role: 'community'
  },
  {
    name: 'Pu Lalnuntluanga',
    email: 'lalnuntluanga@example.com',
    password: 'password123',
    phone: '9876543214',
    role: 'officer'
  },
  {
    name: 'Zothansangi',
    email: 'zothansangi@example.com',
    password: 'password123',
    phone: '9876543215',
    role: 'community'
  },
  {
    name: 'Lalhmingthanga',
    email: 'lalhmingthanga@example.com',
    password: 'password123',
    phone: '9876543216',
    role: 'community'
  },
  {
    name: 'Lalthanpuii',
    email: 'lalthanpuii@example.com',
    password: 'password123',
    phone: '9876543217',
    role: 'community'
  }
];

const areas = [
  { name: 'Aizawl', lat: 23.7307, lng: 92.7173 },
  { name: 'Lunglei', lat: 22.8894, lng: 92.7472 },
  { name: 'Champhai', lat: 23.4719, lng: 93.3269 },
  { name: 'Kolasib', lat: 24.2250, lng: 92.6758 },
  { name: 'Serchhip', lat: 23.2889, lng: 92.8378 },
  { name: 'Mamit', lat: 23.9289, lng: 92.4769 },
  { name: 'Saiha', lat: 22.4833, lng: 92.9833 },
  { name: 'Lawngtlai', lat: 22.5333, lng: 92.9000 }
];

const symptoms = [
  'diarrhea',
  'vomiting',
  'fever',
  'abdominal pain',
  'nausea',
  'dehydration',
  'headache',
  'fatigue'
];

const descriptions = [
  'Water has unusual smell and color',
  'Multiple cases of stomach illness reported',
  'Water source near agricultural runoff',
  'Recent flooding in the area',
  'Suspected sewage contamination',
  'Water turbidity visibly high',
  'Community members complaining of taste issues',
  'Children falling sick after drinking water',
  'Nearby industrial activity detected',
  'Natural water source showing signs of pollution'
];

// Helper Functions
function randomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function randomNumber(min, max, decimals = 1) {
  return Number((Math.random() * (max - min) + min).toFixed(decimals));
}

function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function getRiskLevel(ph, turbidity, contamination, illnessReports) {
  const phRisk = ph < 6.5 || ph > 8.5 ? 30 : 10;
  const turbidityRisk = turbidity > 5 ? 25 : 10;
  const contaminationRisk = contamination * 5;
  const illnessRisk = illnessReports * 10;
  
  const totalRisk = phRisk + turbidityRisk + contaminationRisk + illnessRisk;
  
  if (totalRisk > 70) return 'high';
  if (totalRisk > 40) return 'medium';
  return 'low';
}

function getAIPrediction(ph, turbidity, contamination, illnessReports) {
  const riskScore = (
    (Math.abs(7 - ph) * 10) +
    (turbidity * 5) +
    (contamination * 8) +
    (illnessReports * 12)
  ) / 100;

  const outbreakProbability = Math.min(riskScore * 100, 95);

  let recommendation;
  if (outbreakProbability > 70) {
    recommendation = 'Immediate action required: Restrict water usage, conduct water treatment, alert health authorities';
  } else if (outbreakProbability > 40) {
    recommendation = 'Monitor closely: Increase testing frequency, inform community, prepare contingency plans';
  } else {
    recommendation = 'Continue regular monitoring: Maintain standard water quality protocols';
  }

  return {
    outbreak_probability: Number(outbreakProbability.toFixed(2)),
    risk_score: Number(riskScore.toFixed(2)),
    recommendation
  };
}

// Generate Sample Reports
function generateReports(users, count = 247) {
  const reports = [];
  const endDate = new Date();
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - 10); // 10 months of data

  for (let i = 0; i < count; i++) {
    const area = randomElement(areas);
    const ph = randomNumber(4.5, 9.0, 1);
    const turbidity = randomNumber(1.0, 15.0, 1);
    const contamination = randomNumber(1, 10, 1);
    const illnessReports = Math.floor(randomNumber(0, 15, 0));

    const report = {
      user: randomElement(users)._id,
      location: {
        area: area.name,
        lat: area.lat + randomNumber(-0.1, 0.1, 4),
        lng: area.lng + randomNumber(-0.1, 0.1, 4)
      },
      ph,
      turbidity,
      contamination_level: contamination,
      illness_reports: illnessReports,
      symptoms: Array.from(
        { length: Math.floor(randomNumber(1, 4, 0)) },
        () => randomElement(symptoms)
      ),
      description: randomElement(descriptions),
      risk_level: getRiskLevel(ph, turbidity, contamination, illnessReports),
      ai_prediction: getAIPrediction(ph, turbidity, contamination, illnessReports),
      status: randomElement(['pending', 'reviewed', 'resolved']),
      createdAt: randomDate(startDate, endDate)
    };

    reports.push(report);
  }

  // Sort by date
  reports.sort((a, b) => a.createdAt - b.createdAt);
  return reports;
}

// Generate Alerts from High-Risk Reports
function generateAlerts(reports, count = 20) {
  const highRiskReports = reports
    .filter(r => r.risk_level === 'high')
    .slice(-count);

  return highRiskReports.map(report => {
    const severities = {
      high: ['Critical', 'Critical', 'Warning'][Math.floor(Math.random() * 3)]
    };

    const messages = [
      `High contamination detected in ${report.location.area}`,
      `Water quality deteriorating in ${report.location.area}`,
      `Multiple illness reports in ${report.location.area}`,
      `Urgent: Unsafe water conditions in ${report.location.area}`,
      `Disease outbreak risk in ${report.location.area}`
    ];

    return {
      title: `Alert: ${report.location.area}`,
      message: randomElement(messages),
      severity: severities.high,
      area: report.location.area,
      report: report._id,
      status: Math.random() > 0.3 ? 'active' : 'resolved',
      createdAt: new Date(report.createdAt.getTime() + 3600000) // 1 hour after report
    };
  });
}

// Main Function
async function generateSampleData() {
  try {
    console.log('🚀 Starting sample data generation...\n');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB\n');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Report.deleteMany({});
    await Alert.deleteMany({});
    console.log('✅ Cleared old data\n');

    // Create Users
    console.log('📝 Generating sample users...');
    const hashedUsers = await Promise.all(
      sampleUsers.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10)
      }))
    );
    const users = await User.insertMany(hashedUsers);
    console.log(`✅ Created ${users.length} users\n`);

    // Create Reports
    console.log('📝 Generating sample reports...');
    const reportsData = generateReports(users, 247);
    const reports = await Report.insertMany(reportsData);
    console.log(`✅ Created ${reports.length} reports\n`);

    // Create Alerts
    console.log('📝 Generating sample alerts...');
    const alertsData = generateAlerts(reports, 20);
    const alerts = await Alert.insertMany(alertsData);
    console.log(`✅ Created ${alerts.length} alerts\n`);

    // Summary Statistics
    console.log('📊 DATABASE POPULATED SUCCESSFULLY!');
    console.log('================================');
    console.log(`👥 Users: ${users.length}`);
    console.log(`📝 Reports: ${reports.length}`);
    console.log(`🚨 Alerts: ${alerts.length}`);
    console.log('================================\n');

    // Breakdown by Risk Level
    const lowRisk = reports.filter(r => r.risk_level === 'low').length;
    const mediumRisk = reports.filter(r => r.risk_level === 'medium').length;
    const highRisk = reports.filter(r => r.risk_level === 'high').length;

    console.log('📊 RISK DISTRIBUTION:');
    console.log(`🟢 Low Risk: ${lowRisk}`);
    console.log(`🟡 Medium Risk: ${mediumRisk}`);
    console.log(`🔴 High Risk: ${highRisk}\n`);

    // Top Areas
    const areaCount = {};
    reports.forEach(r => {
      areaCount[r.location.area] = (areaCount[r.location.area] || 0) + 1;
    });
    const topAreas = Object.entries(areaCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    console.log('📍 TOP 5 AFFECTED AREAS:');
    topAreas.forEach(([area, count], i) => {
      console.log(`${i + 1}. ${area}: ${count} reports`);
    });
    console.log('\n');

    // Active Alerts
    const activeAlerts = alerts.filter(a => a.status === 'active').length;
    console.log(`🚨 Active Alerts: ${activeAlerts}`);
    console.log(`✅ Resolved Alerts: ${alerts.length - activeAlerts}\n`);

    // Sample Login Credentials
    console.log('🔐 SAMPLE LOGIN CREDENTIALS:');
    console.log('================================');
    console.log('Health Officer:');
    console.log('  Email: lalthanzara@example.com');
    console.log('  Password: password123\n');
    console.log('Community User:');
    console.log('  Email: ngurthankh@example.com');
    console.log('  Password: password123\n');

    console.log('✅ All done! Database is ready for use.\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

// Run the generator
generateSampleData();