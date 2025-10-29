import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  location: {
    area: String,
    lat: String,
    lng: String
  },
  ph: {
    type: Number,
    required: true
  },
  turbidity: {
    type: Number,
    required: true
  },
  contaminationLevel: {
    type: Number,
    required: true
  },
  illnessReports: {
    type: Number,
    default: 0
  },
  symptoms: [String],
  description: String,
  prediction: {
    riskLevel: String,
    riskScore: Number,
    outbreakProbability: Number,
    recommendations: [String],
    riskFactors: [String]
  },
  status: {
    type: String,
    enum: ['pending', 'verified', 'resolved'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Report', reportSchema);