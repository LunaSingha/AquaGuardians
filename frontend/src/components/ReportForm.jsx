import React, { useState } from 'react';
import { reportsAPI } from '../services/api';

function ReportForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    area: '',
    lat: '',
    lng: '',
    ph: '',
    turbidity: '',
    contaminationLevel: '',
    illnessReports: '',
    description: ''
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setPrediction(null);

    try {
      const reportData = {
        location: {
          area: formData.area,
          lat: formData.lat,
          lng: formData.lng
        },
        ph: parseFloat(formData.ph),
        turbidity: parseFloat(formData.turbidity),
        contaminationLevel: parseFloat(formData.contaminationLevel),
        illnessReports: parseInt(formData.illnessReports),
        symptoms: [],
        description: formData.description
      };

      const response = await reportsAPI.submit(reportData);
      setPrediction(response.data.prediction);
      
      // Reset form
      setFormData({
        area: '',
        lat: '',
        lng: '',
        ph: '',
        turbidity: '',
        contaminationLevel: '',
        illnessReports: '',
        description: ''
      });

      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Submit Water Quality Report
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Location */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location / Area *
            </label>
            <input
              type="text"
              name="area"
              value={formData.area}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Aizawl, Mizoram"
              required
            />
          </div>

          {/* Coordinates */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Latitude (Optional)
            </label>
            <input
              type="text"
              name="lat"
              value={formData.lat}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., 23.7307"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Longitude (Optional)
            </label>
            <input
              type="text"
              name="lng"
              value={formData.lng}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., 92.7173"
            />
          </div>

          {/* Water Quality Parameters */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              pH Level * (0-14)
            </label>
            <input
              type="number"
              step="0.1"
              name="ph"
              value={formData.ph}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., 7.0"
              min="0"
              max="14"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Turbidity * (NTU)
            </label>
            <input
              type="number"
              step="0.1"
              name="turbidity"
              value={formData.turbidity}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., 5.0"
              min="0"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contamination Level * (0-10)
            </label>
            <input
              type="number"
              step="0.1"
              name="contaminationLevel"
              value={formData.contaminationLevel}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., 3.0"
              min="0"
              max="10"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Illness Reports *
            </label>
            <input
              type="number"
              name="illnessReports"
              value={formData.illnessReports}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., 2"
              min="0"
              required
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Additional details about water quality issues..."
            ></textarea>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
        >
          {loading ? 'Analyzing...' : 'Submit Report'}
        </button>
      </form>

      {/* Prediction Result */}
      {prediction && (
        <div className="mt-6 p-6 bg-gray-50 rounded-lg border-l-4"
          style={{ borderLeftColor: prediction.color || '#333' }}>
          <h3 className="text-lg font-bold text-gray-800 mb-3">
            AI Prediction Results
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Risk Level:</span>
              <span className={`px-4 py-1 rounded-full font-bold ${
                prediction.risk_level === 'CRITICAL' ? 'bg-red-100 text-red-700' :
                prediction.risk_level === 'HIGH' ? 'bg-orange-100 text-orange-700' :
                prediction.risk_level === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                {prediction.risk_level}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Risk Score:</span>
              <span className="font-bold">{prediction.risk_score}/100</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Outbreak Probability:</span>
              <span className="font-bold">
                {(prediction.outbreak_probability * 100).toFixed(1)}%
              </span>
            </div>
            
            <div className="mt-4">
              <p className="font-medium text-gray-700 mb-2">Recommendations:</p>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                {prediction.recommendations?.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReportForm;
