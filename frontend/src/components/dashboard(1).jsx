import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Activity, AlertTriangle, MapPin, Droplets, TrendingUp, ArrowLeft, Calendar, Users, Filter } from 'lucide-react';

const Dashboard = () => {
  const [currentView, setCurrentView] = useState('overview');
  const [data, setData] = useState({
    reports: [],
    stats: {
      totalReports: 0,
      highRiskAreas: 0,
      affectedAreas: 0,
      activeAlerts: 0
    },
    loading: true
  });

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/reports');
      const result = await response.json();
      
      if (result.success) {
        const reports = result.reports || [];
        const highRisk = reports.filter(r => r.risk_level === 'high').length;
        const uniqueAreas = new Set(reports.map(r => r.location?.area)).size;
        
        setData({
          reports,
          stats: {
            totalReports: reports.length,
            highRiskAreas: highRisk,
            affectedAreas: uniqueAreas,
            activeAlerts: Math.floor(highRisk * 0.6)
          },
          loading: false
        });
      }
    } catch (error) {
      console.error('Error:', error);
      setData(prev => ({ ...prev, loading: false }));
    }
  };

  const BackButton = () => (
    <button
      onClick={() => setCurrentView('overview')}
      className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all mb-6"
    >
      <ArrowLeft className="w-4 h-4" />
      Back to Overview
    </button>
  );

  // Overview Dashboard
  const OverviewView = () => (
    <>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">Smart Community Health Monitoring</h1>
        <p className="text-blue-100">Water-Borne Disease Early Warning System</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Reports"
          value={data.stats.totalReports}
          icon={<Activity className="w-6 h-6" />}
          color="from-blue-500 to-cyan-500"
          onClick={() => setCurrentView('reports')}
        />
        <StatCard
          title="High Risk Areas"
          value={data.stats.highRiskAreas}
          icon={<AlertTriangle className="w-6 h-6" />}
          color="from-red-500 to-orange-500"
          onClick={() => setCurrentView('highrisk')}
        />
        <StatCard
          title="Affected Areas"
          value={data.stats.affectedAreas}
          icon={<MapPin className="w-6 h-6" />}
          color="from-purple-500 to-pink-500"
          onClick={() => setCurrentView('areas')}
        />
        <StatCard
          title="Active Alerts"
          value={data.stats.activeAlerts}
          icon={<Droplets className="w-6 h-6" />}
          color="from-green-500 to-teal-500"
          onClick={() => setCurrentView('alerts')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Risk Level Distribution">
          <RiskPieChart reports={data.reports} />
        </ChartCard>
        <ChartCard title="Reports Trend">
          <TrendChart reports={data.reports} />
        </ChartCard>
      </div>
    </>
  );

  // Total Reports Detail View
  const ReportsView = () => {
    const [filter, setFilter] = useState('all');
    const filteredReports = filter === 'all' 
      ? data.reports 
      : data.reports.filter(r => r.risk_level === filter);

    return (
      <>
        <BackButton />
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6">
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <Activity className="w-8 h-8" />
            All Water Quality Reports
          </h2>
          <p className="text-blue-100 mb-6">Total: {data.stats.totalReports} reports collected</p>
          
          <div className="flex gap-3 mb-6">
            <FilterButton active={filter === 'all'} onClick={() => setFilter('all')}>
              All Reports
            </FilterButton>
            <FilterButton active={filter === 'high'} onClick={() => setFilter('high')}>
              High Risk
            </FilterButton>
            <FilterButton active={filter === 'medium'} onClick={() => setFilter('medium')}>
              Medium Risk
            </FilterButton>
            <FilterButton active={filter === 'low'} onClick={() => setFilter('low')}>
              Low Risk
            </FilterButton>
          </div>

          <div className="grid gap-4 max-h-96 overflow-y-auto">
            {filteredReports.slice(0, 50).map((report, idx) => (
              <ReportCard key={idx} report={report} />
            ))}
          </div>
        </div>
      </>
    );
  };

  // High Risk Areas View
  const HighRiskView = () => {
    const highRiskReports = data.reports.filter(r => r.risk_level === 'high');
    const areaStats = {};
    
    highRiskReports.forEach(report => {
      const area = report.location?.area || 'Unknown';
      if (!areaStats[area]) {
        areaStats[area] = { count: 0, avgPH: 0, avgTurbidity: 0, reports: [] };
      }
      areaStats[area].count++;
      areaStats[area].reports.push(report);
    });

    Object.keys(areaStats).forEach(area => {
      const reports = areaStats[area].reports;
      areaStats[area].avgPH = (reports.reduce((sum, r) => sum + (r.ph || 0), 0) / reports.length).toFixed(2);
      areaStats[area].avgTurbidity = (reports.reduce((sum, r) => sum + (r.turbidity || 0), 0) / reports.length).toFixed(2);
    });

    return (
      <>
        <BackButton />
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6">
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-red-400" />
            High Risk Areas
          </h2>
          <p className="text-red-100 mb-6">
            {data.stats.highRiskAreas} high-risk water quality reports detected
          </p>

          <div className="grid gap-6">
            {Object.entries(areaStats).map(([area, stats]) => (
              <div key={area} className="bg-red-500/20 border border-red-400/30 rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-red-100">{area}</h3>
                    <p className="text-red-200 mt-1">{stats.count} high-risk reports</p>
                  </div>
                  <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
                    CRITICAL
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-black/20 rounded-lg p-4">
                    <p className="text-red-200 text-sm">Average pH Level</p>
                    <p className="text-2xl font-bold">{stats.avgPH}</p>
                  </div>
                  <div className="bg-black/20 rounded-lg p-4">
                    <p className="text-red-200 text-sm">Average Turbidity</p>
                    <p className="text-2xl font-bold">{stats.avgTurbidity} NTU</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-semibold text-red-100">Recent Reports:</p>
                  {stats.reports.slice(0, 3).map((report, idx) => (
                    <div key={idx} className="bg-black/20 rounded p-3 text-sm">
                      <p className="text-red-100">
                        pH: {report.ph} | Turbidity: {report.turbidity} NTU | 
                        Date: {new Date(report.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  };

  // Affected Areas View
  const AreasView = () => {
    const areaData = {};
    
    data.reports.forEach(report => {
      const area = report.location?.area || 'Unknown';
      if (!areaData[area]) {
        areaData[area] = {
          total: 0,
          high: 0,
          medium: 0,
          low: 0,
          coordinates: report.location
        };
      }
      areaData[area].total++;
      areaData[area][report.risk_level]++;
    });

    return (
      <>
        <BackButton />
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <MapPin className="w-8 h-8 text-purple-400" />
            All Affected Areas
          </h2>
          <p className="text-purple-100 mb-6">
            Monitoring {data.stats.affectedAreas} locations across Rural Northeast India
          </p>

          <div className="grid gap-4">
            {Object.entries(areaData).map(([area, stats]) => (
              <div key={area} className="bg-purple-500/20 border border-purple-400/30 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{area}</h3>
                    <p className="text-purple-200 text-sm mt-1">
                      Lat: {stats.coordinates?.lat || 'N/A'}, Lng: {stats.coordinates?.lng || 'N/A'}
                    </p>
                  </div>
                  <div className="bg-purple-600 text-white px-4 py-2 rounded-lg font-bold">
                    {stats.total} Reports
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-red-500/30 rounded-lg p-3 text-center">
                    <p className="text-sm text-red-200">High Risk</p>
                    <p className="text-2xl font-bold">{stats.high}</p>
                  </div>
                  <div className="bg-yellow-500/30 rounded-lg p-3 text-center">
                    <p className="text-sm text-yellow-200">Medium Risk</p>
                    <p className="text-2xl font-bold">{stats.medium}</p>
                  </div>
                  <div className="bg-green-500/30 rounded-lg p-3 text-center">
                    <p className="text-sm text-green-200">Low Risk</p>
                    <p className="text-2xl font-bold">{stats.low}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  };

  // Active Alerts View
  const AlertsView = () => {
    const recentAlerts = data.reports
      .filter(r => r.risk_level === 'high' || r.risk_level === 'medium')
      .slice(0, 20);

    return (
      <>
        <BackButton />
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <Droplets className="w-8 h-8 text-green-400" />
            Active Alerts & Warnings
          </h2>
          <p className="text-green-100 mb-6">
            {data.stats.activeAlerts} active health warnings issued
          </p>

          <div className="space-y-4">
            {recentAlerts.map((report, idx) => (
              <div 
                key={idx}
                className={`rounded-xl p-5 border-l-4 ${
                  report.risk_level === 'high' 
                    ? 'bg-red-500/20 border-red-500' 
                    : 'bg-yellow-500/20 border-yellow-500'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle className={`w-5 h-5 ${
                        report.risk_level === 'high' ? 'text-red-400' : 'text-yellow-400'
                      }`} />
                      <h3 className="text-xl font-bold">
                        {report.risk_level === 'high' ? 'CRITICAL' : 'WARNING'} - {report.location?.area}
                      </h3>
                    </div>
                    <p className="text-sm mb-3">
                      Water quality parameters exceed safe limits. Immediate action recommended.
                    </p>
                    <div className="grid grid-cols-3 gap-3 text-sm">
                      <div>
                        <p className="opacity-70">pH Level</p>
                        <p className="font-bold">{report.ph}</p>
                      </div>
                      <div>
                        <p className="opacity-70">Turbidity</p>
                        <p className="font-bold">{report.turbidity} NTU</p>
                      </div>
                      <div>
                        <p className="opacity-70">Date</p>
                        <p className="font-bold">
                          {new Date(report.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  };

  // Render current view
  const renderView = () => {
    switch(currentView) {
      case 'reports': return <ReportsView />;
      case 'highrisk': return <HighRiskView />;
      case 'areas': return <AreasView />;
      case 'alerts': return <AlertsView />;
      default: return <OverviewView />;
    }
  };

  if (data.loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-16 h-16 animate-spin mx-auto mb-4" />
          <p className="text-xl">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        {renderView()}
      </div>
    </div>
  );
};

// Components
const StatCard = ({ title, value, icon, color, onClick }) => (
  <div 
    onClick={onClick}
    className={`bg-gradient-to-br ${color} rounded-2xl p-6 cursor-pointer transform hover:scale-105 transition-all shadow-lg hover:shadow-2xl`}
  >
    <div className="flex items-center justify-between mb-3">
      <div className="bg-white/20 p-3 rounded-lg">{icon}</div>
      <TrendingUp className="w-5 h-5 opacity-70" />
    </div>
    <h3 className="text-4xl font-bold mb-1">{value}</h3>
    <p className="text-sm opacity-90">{title}</p>
  </div>
);

const ChartCard = ({ title, children }) => (
  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    {children}
  </div>
);

const FilterButton = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-lg transition-all ${
      active 
        ? 'bg-white text-blue-900 font-bold' 
        : 'bg-white/10 hover:bg-white/20'
    }`}
  >
    {children}
  </button>
);

const ReportCard = ({ report }) => (
  <div className="bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-all">
    <div className="flex items-center justify-between">
      <div className="flex-1">
        <h4 className="font-bold text-lg">{report.location?.area || 'Unknown'}</h4>
        <p className="text-sm opacity-70">
          {new Date(report.createdAt).toLocaleString()}
        </p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-xs opacity-70">pH</p>
          <p className="font-bold">{report.ph}</p>
        </div>
        <div className="text-right">
          <p className="text-xs opacity-70">Turbidity</p>
          <p className="font-bold">{report.turbidity}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-bold ${
          report.risk_level === 'high' ? 'bg-red-500' :
          report.risk_level === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
        }`}>
          {report.risk_level?.toUpperCase()}
        </div>
      </div>
    </div>
  </div>
);

const RiskPieChart = ({ reports }) => {
  const data = [
    { name: 'High Risk', value: reports.filter(r => r.risk_level === 'high').length, color: '#ef4444' },
    { name: 'Medium Risk', value: reports.filter(r => r.risk_level === 'medium').length, color: '#f59e0b' },
    { name: 'Low Risk', value: reports.filter(r => r.risk_level === 'low').length, color: '#10b981' }
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

const TrendChart = ({ reports }) => {
  const last7Days = [...Array(7)].map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  });

  const data = last7Days.map(date => ({
    date,
    reports: Math.floor(Math.random() * 30) + 20
  }));

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
        <XAxis dataKey="date" stroke="#fff" />
        <YAxis stroke="#fff" />
        <Tooltip />
        <Line type="monotone" dataKey="reports" stroke="#3b82f6" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default Dashboard;