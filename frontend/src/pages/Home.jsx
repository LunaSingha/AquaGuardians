import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalReports: 0,
    activeAlerts: 0,
    areasMonitored: 0,
    healthyAreas: 0
  });
  const [recentAlerts, setRecentAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      // Fetch stats
      const statsRes = await axios.get('http://localhost:5000/api/analytics/dashboard');
      
      // Fetch recent alerts
      const alertsRes = await axios.get('http://localhost:5000/api/alerts?limit=5');
      
      if (statsRes.data.success) {
        setStats({
          totalReports: statsRes.data.data.totalReports || 0,
          activeAlerts: alertsRes.data.alerts?.length || 0,
          areasMonitored: statsRes.data.data.uniqueAreas?.length || 0,
          healthyAreas: Math.max(0, (statsRes.data.data.uniqueAreas?.length || 0) - (alertsRes.data.alerts?.length || 0))
        });
      }
      
      if (alertsRes.data.success) {
        setRecentAlerts(alertsRes.data.alerts || []);
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching home data:', error);
      // Set default stats on error
      setStats({
        totalReports: 0,
        activeAlerts: 0,
        areasMonitored: 0,
        healthyAreas: 0
      });
      setLoading(false);
    }
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel?.toLowerCase()) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">
              🌊 AquaGuardians
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Smart Community Health Monitoring for Northeast India
            </p>
            <p className="text-lg max-w-3xl mx-auto mb-10 text-blue-50">
              Real-time water quality monitoring and early warning system for water-borne diseases. 
              Protecting communities through data-driven health insights.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => navigate('/login')}
                className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
              >
                Get Started
              </button>
              <button
                onClick={() => navigate('/register')}
                className="px-8 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors shadow-lg border-2 border-white"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Total Reports', value: stats.totalReports, icon: '📊', color: 'bg-blue-500' },
            { label: 'Active Alerts', value: stats.activeAlerts, icon: '🚨', color: 'bg-red-500' },
            { label: 'Areas Monitored', value: stats.areasMonitored, icon: '📍', color: 'bg-green-500' },
            { label: 'Healthy Areas', value: stats.healthyAreas, icon: '✅', color: 'bg-emerald-500' }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} text-white text-3xl p-4 rounded-full`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          How AquaGuardians Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: '1. Report Water Quality',
              description: 'Community members submit water quality reports including pH, turbidity, and contamination levels.',
              icon: '💧',
              color: 'from-blue-400 to-blue-600'
            },
            {
              title: '2. AI Analysis',
              description: 'Our AI system analyzes data in real-time to predict disease outbreak risks and identify patterns.',
              icon: '🤖',
              color: 'from-purple-400 to-purple-600'
            },
            {
              title: '3. Early Warnings',
              description: 'Instant alerts sent to health officers and community members when risks are detected.',
              icon: '⚡',
              color: 'from-red-400 to-red-600'
            }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all hover:-translate-y-1">
              <div className={`bg-gradient-to-r ${feature.color} w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Alerts Section */}
      {recentAlerts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Recent Alerts
          </h2>
          <div className="space-y-4">
            {recentAlerts.map((alert) => (
              <div
                key={alert._id}
                className={`rounded-lg border-2 p-6 shadow-md hover:shadow-lg transition-shadow ${getRiskColor(alert.riskLevel)}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">
                        {alert.riskLevel?.toLowerCase() === 'critical' ? '🔴' : 
                         alert.riskLevel?.toLowerCase() === 'high' ? '🟠' :
                         alert.riskLevel?.toLowerCase() === 'medium' ? '🟡' : '🟢'}
                      </span>
                      <h3 className="text-xl font-bold">{alert.message}</h3>
                    </div>
                    <div className="flex items-center gap-6 text-sm mt-3">
                      <span className="flex items-center gap-1">
                        📍 {alert.location?.area || 'Unknown Area'}
                      </span>
                      <span className="flex items-center gap-1">
                        🕐 {formatDate(alert.createdAt)}
                      </span>
                      <span className="flex items-center gap-1 font-semibold">
                        Risk: {alert.riskLevel || 'Unknown'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Join the Movement
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Help protect your community by monitoring water quality and staying informed about health risks.
          </p>
          <button
            onClick={() => navigate('/register')}
            className="px-10 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors shadow-xl"
          >
            Sign Up Today
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2024 AquaGuardians. Protecting communities through smart health monitoring.
            </p>
            <p className="text-gray-500 mt-2 text-sm">
              Built for Smart Community Health Monitoring in Rural Northeast India
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;