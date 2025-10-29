import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Dummy Data
const dummyStats = {
  totalReports: 247,
  highRiskAreas: 12,
  activeAlerts: 8,
  recentActivity: 45
};

const dummyRecentReports = [
  { id: 1, area: 'Aizawl', ph: 5.8, turbidity: 9.2, risk: 'High', date: '2024-10-29', time: '14:30' },
  { id: 2, area: 'Lunglei', ph: 6.5, turbidity: 5.1, risk: 'Medium', date: '2024-10-29', time: '12:15' },
  { id: 3, area: 'Champhai', ph: 7.0, turbidity: 3.2, risk: 'Low', date: '2024-10-29', time: '10:45' },
  { id: 4, area: 'Kolasib', ph: 5.2, turbidity: 11.5, risk: 'High', date: '2024-10-28', time: '16:20' },
  { id: 5, area: 'Serchhip', ph: 6.8, turbidity: 4.8, risk: 'Medium', date: '2024-10-28', time: '09:30' }
];

const dummyAlerts = [
  { id: 1, message: 'High contamination detected in Aizawl', severity: 'Critical', time: '2 hours ago', area: 'Aizawl' },
  { id: 2, message: 'Water quality deteriorating in Lunglei', severity: 'Warning', time: '5 hours ago', area: 'Lunglei' },
  { id: 3, message: 'Multiple illness reports in Champhai', severity: 'Alert', time: '1 day ago', area: 'Champhai' }
];

const trendData = [
  { month: 'Jan', reports: 35, highRisk: 8 },
  { month: 'Feb', reports: 42, highRisk: 12 },
  { month: 'Mar', reports: 38, highRisk: 9 },
  { month: 'Apr', reports: 51, highRisk: 15 },
  { month: 'May', reports: 45, highRisk: 11 },
  { month: 'Jun', reports: 48, highRisk: 13 },
  { month: 'Jul', reports: 56, highRisk: 18 },
  { month: 'Aug', reports: 52, highRisk: 14 },
  { month: 'Sep', reports: 47, highRisk: 12 },
  { month: 'Oct', reports: 59, highRisk: 16 }
];

const riskDistribution = [
  { name: 'Low Risk', value: 156, color: '#10B981' },
  { name: 'Medium Risk', value: 79, color: '#F59E0B' },
  { name: 'High Risk', value: 12, color: '#EF4444' }
];

const topAffectedAreas = [
  { area: 'Aizawl', reports: 45, risk: 85 },
  { area: 'Lunglei', reports: 32, risk: 72 },
  { area: 'Champhai', reports: 28, risk: 68 },
  { area: 'Kolasib', reports: 25, risk: 65 },
  { area: 'Serchhip', reports: 22, risk: 58 }
];

function DemoDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);

  const StatCard = ({ title, value, icon, trend, color }) => (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold mt-2" style={{ color }}>{value}</p>
          {trend && (
            <p className="text-sm text-gray-500 mt-2">
              <span className={trend > 0 ? 'text-green-600' : 'text-red-600'}>
                {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
              </span> from last week
            </p>
          )}
        </div>
        <div className="text-4xl opacity-20">{icon}</div>
      </div>
    </div>
  );

  const AlertCard = ({ alert }) => {
    const severityColors = {
      Critical: 'bg-red-100 text-red-800 border-red-300',
      Warning: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      Alert: 'bg-orange-100 text-orange-800 border-orange-300'
    };

    return (
      <div className={`border-l-4 p-4 rounded-r-lg ${severityColors[alert.severity]}`}>
        <div className="flex items-start justify-between">
          <div>
            <p className="font-semibold">{alert.message}</p>
            <p className="text-sm mt-1 opacity-75">{alert.area} • {alert.time}</p>
          </div>
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-white bg-opacity-50">
            {alert.severity}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Aqua Guardians</h1>
                <p className="text-xs text-gray-500">Smart Water Quality Monitoring</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {dummyAlerts.length}
                </span>
              </button>

              <div className="flex items-center space-x-2">
                <div className="bg-blue-600 text-white rounded-full h-8 w-8 flex items-center justify-center font-semibold">
                  L
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">Lalthanzara</p>
                  <p className="text-gray-500 text-xs">Health Officer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Notifications Dropdown */}
      {showNotifications && (
        <div className="absolute right-4 top-20 w-96 bg-white rounded-lg shadow-xl border z-50">
          <div className="p-4 border-b">
            <h3 className="font-semibold text-gray-900">Notifications</h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {dummyAlerts.map(alert => (
              <div key={alert.id} className="p-4 border-b hover:bg-gray-50">
                <AlertCard alert={alert} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {['dashboard', 'reports', 'analytics', 'alerts'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 border-b-2 font-medium text-sm capitalize transition ${
                  activeTab === tab
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Reports"
            value={dummyStats.totalReports}
            icon="📊"
            trend={12}
            color="#3B82F6"
          />
          <StatCard
            title="High Risk Areas"
            value={dummyStats.highRiskAreas}
            icon="⚠️"
            trend={-5}
            color="#EF4444"
          />
          <StatCard
            title="Active Alerts"
            value={dummyStats.activeAlerts}
            icon="🚨"
            trend={8}
            color="#F59E0B"
          />
          <StatCard
            title="Recent Activity"
            value={dummyStats.recentActivity}
            icon="⚡"
            trend={15}
            color="#10B981"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Charts */}
          <div className="lg:col-span-2 space-y-8">
            {/* Trend Chart */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Reports Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="reports" stroke="#3B82F6" strokeWidth={2} name="Total Reports" />
                  <Line type="monotone" dataKey="highRisk" stroke="#EF4444" strokeWidth={2} name="High Risk" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Top Affected Areas */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Affected Areas</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={topAffectedAreas}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="area" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="reports" fill="#3B82F6" name="Reports" />
                  <Bar dataKey="risk" fill="#EF4444" name="Risk Score" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Reports Table */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Reports</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Area</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">pH</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Turbidity</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Risk</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dummyRecentReports.map(report => (
                      <tr key={report.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm">{report.area}</td>
                        <td className="py-3 px-4 text-sm">{report.ph}</td>
                        <td className="py-3 px-4 text-sm">{report.turbidity}</td>
                        <td className="py-3 px-4 text-sm">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            report.risk === 'High' ? 'bg-red-100 text-red-800' :
                            report.risk === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {report.risk}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">{report.date} {report.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column - Alerts & Risk Distribution */}
          <div className="space-y-8">
            {/* Risk Distribution */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={riskDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {riskDistribution.map(item => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-sm text-gray-700">{item.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Alerts */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Active Alerts</h3>
                <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                  {dummyAlerts.length} Active
                </span>
              </div>
              <div className="space-y-3">
                {dummyAlerts.map(alert => (
                  <AlertCard key={alert.id} alert={alert} />
                ))}
              </div>
              <button className="w-full mt-4 py-2 px-4 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition font-medium text-sm">
                View All Alerts →
              </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm">
                  Submit New Report
                </button>
                <button className="w-full py-3 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium text-sm">
                  Run AI Prediction
                </button>
                <button className="w-full py-3 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-medium text-sm">
                  Generate Analytics
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DemoDashboard;