import React, { useState, useEffect } from 'react';
import { alertsAPI } from '../services/api';

function AlertsList() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const response = await alertsAPI.getActive();
      setAlerts(response.data.alerts || []);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center text-gray-500">Loading alerts...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Active Alerts</h2>
        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
          {alerts.length} Active
        </span>
      </div>

      {alerts.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">✅</div>
          <p className="text-gray-500">No active alerts at the moment</p>
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert, index) => (
            <div
              key={alert._id || index}
              className={`p-4 rounded-lg border-l-4 ${
                alert.severity === 'Critical' ? 'bg-red-50 border-red-500' :
                alert.severity === 'High' ? 'bg-orange-50 border-orange-500' :
                alert.severity === 'Medium' ? 'bg-yellow-50 border-yellow-500' :
                'bg-blue-50 border-blue-500'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      alert.severity === 'Critical' ? 'bg-red-200 text-red-800' :
                      alert.severity === 'High' ? 'bg-orange-200 text-orange-800' :
                      alert.severity === 'Medium' ? 'bg-yellow-200 text-yellow-800' :
                      'bg-blue-200 text-blue-800'
                    }`}>
                      {alert.severity}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(alert.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">
                    {alert.title}
                  </h3>
                  <p className="text-gray-700 text-sm mb-2">
                    {alert.description}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>📍 {alert.location}</span>
                    {alert.affectedAreas && alert.affectedAreas.length > 0 && (
                      <span>
                        Affected Areas: {alert.affectedAreas.join(', ')}
                      </span>
                    )}
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AlertsList;
