import React, { useState, useEffect } from 'react';
import { reportsAPI } from '../services/api';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

function Analytics() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await reportsAPI.getAll();
      setReports(response.data.reports || []);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate risk distribution
  const riskDistribution = reports.reduce((acc, report) => {
    const risk = report.prediction?.riskLevel || 'UNKNOWN';
    acc[risk] = (acc[risk] || 0) + 1;
    return acc;
  }, {});

  const doughnutData = {
    labels: Object.keys(riskDistribution),
    datasets: [{
      data: Object.values(riskDistribution),
      backgroundColor: [
        '#10B981', // GREEN for LOW
        '#F59E0B', // YELLOW for MEDIUM
        '#F97316', // ORANGE for HIGH
        '#EF4444', // RED for CRITICAL
      ],
    }],
  };

  // Calculate daily reports (last 7 days)
  const last7Days = [...Array(7)].map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }).reverse();

  const dailyReports = last7Days.map(day => {
    return reports.filter(report => {
      const reportDate = new Date(report.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      return reportDate === day;
    }).length;
  });

  const barData = {
    labels: last7Days,
    datasets: [{
      label: 'Reports per Day',
      data: dailyReports,
      backgroundColor: '#3B82F6',
    }],
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center text-gray-500">Loading analytics...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Analytics & Insights</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Risk Distribution Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Risk Level Distribution
          </h3>
          <div className="flex justify-center">
            <div className="w-64 h-64">
              <Doughnut data={doughnutData} options={{ maintainAspectRatio: true }} />
            </div>
          </div>
        </div>

        {/* Daily Reports Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Reports Timeline (Last 7 Days)
          </h3>
          <Bar data={barData} options={{
            responsive: true,
            plugins: {
              legend: { display: false },
            },
          }} />
        </div>
      </div>

      {/* Summary Stats */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Summary Statistics
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">{reports.length}</p>
            <p className="text-gray-600 text-sm">Total Reports</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-red-600">
              {riskDistribution.CRITICAL || 0}
            </p>
            <p className="text-gray-600 text-sm">Critical</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-orange-600">
              {riskDistribution.HIGH || 0}
            </p>
            <p className="text-gray-600 text-sm">High Risk</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">
              {riskDistribution.LOW || 0}
            </p>
            <p className="text-gray-600 text-sm">Low Risk</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;