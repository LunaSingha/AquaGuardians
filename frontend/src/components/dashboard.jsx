import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Activity, AlertTriangle, MapPin, Droplets, TrendingUp, ArrowLeft, Calendar, Users, Filter, Plus, Brain, Settings, Moon, Sun, Globe, X } from 'lucide-react';

const translations = {
  en: {
    title: 'Smart Community Health Monitoring',
    subtitle: 'Water-Borne Disease Early Warning System',
    totalReports: 'Total Reports',
    highRiskAreas: 'High Risk Areas',
    affectedAreas: 'Affected Areas',
    activeAlerts: 'Active Alerts',
    backToOverview: 'Back to Overview',
    addData: 'Add New Report',
    aiPrediction: 'AI Prediction',
    settings: 'Settings',
    allReports: 'All Water Quality Reports',
    highRisk: 'High Risk',
    mediumRisk: 'Medium Risk',
    lowRisk: 'Low Risk',
    location: 'Location',
    phLevel: 'pH Level',
    turbidity: 'Turbidity',
    riskLevel: 'Risk Level',
    date: 'Date',
    submit: 'Submit Report',
    cancel: 'Cancel',
    predictOutbreak: 'Predict Disease Outbreak',
    analyzing: 'Analyzing data...',
    predictionResult: 'Prediction Result',
    language: 'Language',
    theme: 'Theme',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    close: 'Close'
  },
  hi: {
    title: 'स्मार्ट सामुदायिक स्वास्थ्य निगरानी',
    subtitle: 'जल-जनित रोग प्रारंभिक चेतावनी प्रणाली',
    totalReports: 'कुल रिपोर्ट',
    highRiskAreas: 'उच्च जोखिम क्षेत्र',
    affectedAreas: 'प्रभावित क्षेत्र',
    activeAlerts: 'सक्रिय अलर्ट',
    backToOverview: 'अवलोकन पर वापस जाएं',
    addData: 'नई रिपोर्ट जोड़ें',
    aiPrediction: 'एआई भविष्यवाणी',
    settings: 'सेटिंग्स',
    allReports: 'सभी जल गुणवत्ता रिपोर्ट',
    highRisk: 'उच्च जोखिम',
    mediumRisk: 'मध्यम जोखिम',
    lowRisk: 'कम जोखिम',
    location: 'स्थान',
    phLevel: 'पीएच स्तर',
    turbidity: 'टर्बिडिटी',
    riskLevel: 'जोखिम स्तर',
    date: 'तारीख',
    submit: 'रिपोर्ट सबमिट करें',
    cancel: 'रद्द करें',
    predictOutbreak: 'रोग प्रकोप की भविष्यवाणी करें',
    analyzing: 'डेटा का विश्लेषण...',
    predictionResult: 'भविष्यवाणी परिणाम',
    language: 'भाषा',
    theme: 'थीम',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    close: 'बंद करें'
  },
  ta: {
    title: 'ஸ்மார்ட் சமூக சுகாதார கண்காணிப்பு',
    subtitle: 'நீரால் பரவும் நோய் முன்கூட்டியே எச்சரிக்கை அமைப்பு',
    totalReports: 'மொத்த அறிக்கைகள்',
    highRiskAreas: 'அதிக ஆபத்து பகுதிகள்',
    affectedAreas: 'பாதிக்கப்பட்ட பகுதிகள்',
    activeAlerts: 'செயலில் உள்ள விழிப்பூட்டல்கள்',
    backToOverview: 'கண்ணோட்டத்திற்குத் திரும்பு',
    addData: 'புதிய அறிக்கை சேர்க்கவும்',
    aiPrediction: 'AI கணிப்பு',
    settings: 'அமைப்புகள்',
    allReports: 'அனைத்து நீர் தர அறிக்கைகள்',
    highRisk: 'அதிக ஆபத்து',
    mediumRisk: 'நடுத்தர ஆபத்து',
    lowRisk: 'குறைந்த ஆபத்து',
    location: 'இடம்',
    phLevel: 'pH நிலை',
    turbidity: 'கலங்கல்',
    riskLevel: 'ஆபத்து நிலை',
    date: 'தேதி',
    submit: 'அறிக்கையை சமர்ப்பிக்கவும்',
    cancel: 'ரத்து செய்',
    predictOutbreak: 'நோய் வெடிப்பை கணிக்கவும்',
    analyzing: 'தரவு பகுப்பாய்வு...',
    predictionResult: 'கணிப்பு முடிவு',
    language: 'மொழி',
    theme: 'தீம்',
    darkMode: 'இருண்ட பயன்முறை',
    lightMode: 'ஒளி பயன்முறை',
    close: 'மூடு'
  },
  bn: {
    title: 'স্মার্ট কমিউনিটি স্বাস্থ্য পর্যবেক্ষণ',
    subtitle: 'জল-বাহিত রোগ প্রাথমিক সতর্কতা ব্যবস্থা',
    totalReports: 'মোট রিপোর্ট',
    highRiskAreas: 'উচ্চ ঝুঁকির এলাকা',
    affectedAreas: 'ক্ষতিগ্রস্ত এলাকা',
    activeAlerts: 'সক্রিয় সতর্কতা',
    backToOverview: 'সংক্ষিপ্ত বিবরণে ফিরে যান',
    addData: 'নতুন রিপোর্ট যোগ করুন',
    aiPrediction: 'এআই পূর্বাভাস',
    settings: 'সেটিংস',
    allReports: 'সমস্ত জল গুণমান রিপোর্ট',
    highRisk: 'উচ্চ ঝুঁকি',
    mediumRisk: 'মাঝারি ঝুঁকি',
    lowRisk: 'কম ঝুঁকি',
    location: 'অবস্থান',
    phLevel: 'পিএইচ স্তর',
    turbidity: 'টার্বিডিটি',
    riskLevel: 'ঝুঁকির স্তর',
    date: 'তারিখ',
    submit: 'রিপোর্ট জমা দিন',
    cancel: 'বাতিল',
    predictOutbreak: 'রোগ প্রাদুর্ভাব পূর্বাভাস',
    analyzing: 'ডেটা বিশ্লেষণ...',
    predictionResult: 'পূর্বাভাস ফলাফল',
    language: 'ভাষা',
    theme: 'থিম',
    darkMode: 'ডার্ক মোড',
    lightMode: 'লাইট মোড',
    close: 'বন্ধ করুন'
  }
};

const Dashboard = () => {
  const [currentView, setCurrentView] = useState('overview');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [language, setLanguage] = useState('en');
  const [darkMode, setDarkMode] = useState(true);
  const [aiPrediction, setAIPrediction] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const [formData, setFormData] = useState({
    location: '',
    ph: '',
    turbidity: '',
    temperature: '',
    lat: '',
    lng: ''
  });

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

  const t = translations[language];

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: {
            area: formData.location,
            lat: formData.lat,
            lng: formData.lng
          },
          ph: parseFloat(formData.ph),
          turbidity: parseFloat(formData.turbidity),
          temperature: parseFloat(formData.temperature),
          risk_level: calculateRisk(formData.ph, formData.turbidity)
        })
      });

      if (response.ok) {
        setShowAddForm(false);
        setFormData({ location: '', ph: '', turbidity: '', temperature: '', lat: '', lng: '' });
        fetchData();
      }
    } catch (error) {
      console.error('Error submitting:', error);
    }
  };

  const calculateRisk = (ph, turbidity) => {
    const phNum = parseFloat(ph);
    const turbNum = parseFloat(turbidity);
    if (phNum < 6.5 || phNum > 8.5 || turbNum > 5) return 'high';
    if (phNum < 7 || phNum > 8 || turbNum > 3) return 'medium';
    return 'low';
  };

  const runAIPrediction = async () => {
    setIsAnalyzing(true);
    setAIPrediction(null);

    // Simulate AI analysis
    setTimeout(() => {
      const prediction = {
        riskScore: Math.floor(Math.random() * 40) + 60,
        predictedOutbreak: Math.random() > 0.5 ? 'Cholera' : 'Typhoid',
        affectedPopulation: Math.floor(Math.random() * 5000) + 1000,
        timeframe: '7-14 days',
        recommendations: [
          'Increase water quality monitoring frequency',
          'Alert local health authorities',
          'Distribute water purification tablets',
          'Conduct awareness campaigns'
        ]
      };
      setAIPrediction(prediction);
      setIsAnalyzing(false);
    }, 3000);
  };

  const themeClasses = darkMode 
    ? 'bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white'
    : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-gray-900';

  const cardBg = darkMode ? 'bg-white/10' : 'bg-white';
  const cardHover = darkMode ? 'hover:bg-white/20' : 'hover:bg-gray-50';

  // Top Navigation Bar
  const NavBar = () => (
    <div className={`${darkMode ? 'bg-white/10' : 'bg-white shadow-lg'} backdrop-blur-md rounded-2xl p-4 mb-6 flex items-center justify-between`}>
      <h1 className="text-2xl font-bold">{t.title}</h1>
      <div className="flex gap-3">
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          {t.addData}
        </button>
        <button
          onClick={() => setShowAIModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-all"
        >
          <Brain className="w-5 h-5" />
          {t.aiPrediction}
        </button>
        <button
          onClick={() => setShowSettings(true)}
          className={`p-2 ${darkMode ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-100 hover:bg-gray-200'} rounded-lg transition-all`}
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  // Add Data Form Modal
  const AddDataModal = () => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className={`${cardBg} ${darkMode ? 'text-white' : 'text-gray-900'} rounded-2xl p-6 max-w-md w-full`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">{t.addData}</h2>
          <button onClick={() => setShowAddForm(false)} className="p-2 hover:bg-white/10 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder={t.location}
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            className={`w-full p-3 rounded-lg ${darkMode ? 'bg-white/10' : 'bg-gray-100'} border-none outline-none`}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              step="0.01"
              placeholder="Latitude"
              value={formData.lat}
              onChange={(e) => setFormData({...formData, lat: e.target.value})}
              className={`p-3 rounded-lg ${darkMode ? 'bg-white/10' : 'bg-gray-100'} border-none outline-none`}
              required
            />
            <input
              type="number"
              step="0.01"
              placeholder="Longitude"
              value={formData.lng}
              onChange={(e) => setFormData({...formData, lng: e.target.value})}
              className={`p-3 rounded-lg ${darkMode ? 'bg-white/10' : 'bg-gray-100'} border-none outline-none`}
              required
            />
          </div>
          <input
            type="number"
            step="0.1"
            placeholder={t.phLevel}
            value={formData.ph}
            onChange={(e) => setFormData({...formData, ph: e.target.value})}
            className={`w-full p-3 rounded-lg ${darkMode ? 'bg-white/10' : 'bg-gray-100'} border-none outline-none`}
            required
          />
          <input
            type="number"
            step="0.1"
            placeholder={`${t.turbidity} (NTU)`}
            value={formData.turbidity}
            onChange={(e) => setFormData({...formData, turbidity: e.target.value})}
            className={`w-full p-3 rounded-lg ${darkMode ? 'bg-white/10' : 'bg-gray-100'} border-none outline-none`}
            required
          />
          <input
            type="number"
            step="0.1"
            placeholder="Temperature (°C)"
            value={formData.temperature}
            onChange={(e) => setFormData({...formData, temperature: e.target.value})}
            className={`w-full p-3 rounded-lg ${darkMode ? 'bg-white/10' : 'bg-gray-100'} border-none outline-none`}
            required
          />
          <div className="flex gap-3">
            <button type="submit" className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-bold transition-all">
              {t.submit}
            </button>
            <button type="button" onClick={() => setShowAddForm(false)} className={`flex-1 ${darkMode ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-200 hover:bg-gray-300'} py-3 rounded-lg font-bold transition-all`}>
              {t.cancel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  // AI Prediction Modal
  const AIPredictionModal = () => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className={`${cardBg} ${darkMode ? 'text-white' : 'text-gray-900'} rounded-2xl p-6 max-w-2xl w-full`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <Brain className="w-8 h-8 text-purple-500" />
            {t.aiPrediction}
          </h2>
          <button onClick={() => setShowAIModal(false)} className="p-2 hover:bg-white/10 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!aiPrediction && !isAnalyzing && (
          <div className="text-center py-8">
            <p className="mb-6 opacity-70">Analyze current water quality data to predict potential disease outbreaks</p>
            <button
              onClick={runAIPrediction}
              className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-bold transition-all"
            >
              {t.predictOutbreak}
            </button>
          </div>
        )}

        {isAnalyzing && (
          <div className="text-center py-8">
            <Brain className="w-16 h-16 animate-pulse mx-auto mb-4 text-purple-500" />
            <p className="text-xl">{t.analyzing}</p>
          </div>
        )}

        {aiPrediction && (
          <div className="space-y-4">
            <div className="bg-purple-500/20 border border-purple-500/30 rounded-xl p-4">
              <h3 className="text-xl font-bold mb-3">{t.predictionResult}</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm opacity-70">Risk Score</p>
                  <p className="text-3xl font-bold text-red-400">{aiPrediction.riskScore}%</p>
                </div>
                <div>
                  <p className="text-sm opacity-70">Predicted Disease</p>
                  <p className="text-2xl font-bold">{aiPrediction.predictedOutbreak}</p>
                </div>
                <div>
                  <p className="text-sm opacity-70">Affected Population</p>
                  <p className="text-2xl font-bold">{aiPrediction.affectedPopulation.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm opacity-70">Timeframe</p>
                  <p className="text-2xl font-bold">{aiPrediction.timeframe}</p>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-2">Recommendations:</h4>
              <ul className="space-y-2">
                {aiPrediction.recommendations.map((rec, idx) => (
                  <li key={idx} className={`${darkMode ? 'bg-white/5' : 'bg-gray-100'} p-3 rounded-lg`}>
                    • {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Settings Modal
  const SettingsModal = () => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className={`${cardBg} ${darkMode ? 'text-white' : 'text-gray-900'} rounded-2xl p-6 max-w-md w-full`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">{t.settings}</h2>
          <button onClick={() => setShowSettings(false)} className="p-2 hover:bg-white/10 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="flex items-center gap-2 mb-3 font-bold">
              <Globe className="w-5 h-5" />
              {t.language}
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { code: 'en', name: 'English' },
                { code: 'hi', name: 'हिंदी' },
                { code: 'ta', name: 'தமிழ்' },
                { code: 'bn', name: 'বাংলা' }
              ].map(lang => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`p-3 rounded-lg font-bold transition-all ${
                    language === lang.code
                      ? 'bg-blue-500 text-white'
                      : darkMode ? 'bg-white/10 hover:bg-white/20' : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 mb-3 font-bold">
              {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              {t.theme}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDarkMode(true)}
                className={`p-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${
                  darkMode
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                }`}
              >
                <Moon className="w-5 h-5" />
                {t.darkMode}
              </button>
              <button
                onClick={() => setDarkMode(false)}
                className={`p-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${
                  !darkMode
                    ? 'bg-blue-500 text-white'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                <Sun className="w-5 h-5" />
                {t.lightMode}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const BackButton = () => (
    <button
      onClick={() => setCurrentView('overview')}
      className={`flex items-center gap-2 px-4 py-2 ${darkMode ? 'bg-white/10 hover:bg-white/20' : 'bg-white hover:bg-gray-50 shadow'} rounded-lg transition-all mb-6`}
    >
      <ArrowLeft className="w-4 h-4" />
      {t.backToOverview}
    </button>
  );

  // Overview Dashboard
  const OverviewView = () => (
    <>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">{t.title}</h1>
        <p className={darkMode ? 'text-blue-100' : 'text-blue-600'}>{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title={t.totalReports}
          value={data.stats.totalReports}
          icon={<Activity className="w-6 h-6" />}
          color="from-blue-500 to-cyan-500"
          onClick={() => setCurrentView('reports')}
        />
        <StatCard
          title={t.highRiskAreas}
          value={data.stats.highRiskAreas}
          icon={<AlertTriangle className="w-6 h-6" />}
          color="from-red-500 to-orange-500"
          onClick={() => setCurrentView('highrisk')}
        />
        <StatCard
          title={t.affectedAreas}
          value={data.stats.affectedAreas}
          icon={<MapPin className="w-6 h-6" />}
          color="from-purple-500 to-pink-500"
          onClick={() => setCurrentView('areas')}
        />
        <StatCard
          title={t.activeAlerts}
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
        <div className={`${cardBg} backdrop-blur-md rounded-2xl p-6 mb-6`}>
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <Activity className="w-8 h-8" />
            {t.allReports}
          </h2>
          <p className={`${darkMode ? 'text-blue-100' : 'text-blue-600'} mb-6`}>Total: {data.stats.totalReports} reports collected</p>
          
          <div className="flex gap-3 mb-6 flex-wrap">
            <FilterButton active={filter === 'all'} onClick={() => setFilter('all')}>
              All Reports
            </FilterButton>
            <FilterButton active={filter === 'high'} onClick={() => setFilter('high')}>
              {t.highRisk}
            </FilterButton>
            <FilterButton active={filter === 'medium'} onClick={() => setFilter('medium')}>
              {t.mediumRisk}
            </FilterButton>
            <FilterButton active={filter === 'low'} onClick={() => setFilter('low')}>
              {t.lowRisk}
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
        <div className={`${cardBg} backdrop-blur-md rounded-2xl p-6 mb-6`}>
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-red-400" />
            {t.highRiskAreas}
          </h2>
          <p className="text-red-400 mb-6">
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
        <div className={`${cardBg} backdrop-blur-md rounded-2xl p-6`}>
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <MapPin className="w-8 h-8 text-purple-400" />
            {t.affectedAreas}
          </h2>
          <p className="text-purple-400 mb-6">
            Monitoring {data.stats.affectedAreas} locations across Rural Northeast India
          </p>

          <div className="grid gap-4">
            {Object.entries(areaData).map(([area, stats]) => (
              <div key={area} className="bg-purple-500/20 border border-purple-400/30 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{area}</h3>
                    <p className="text-purple-300 text-sm mt-1">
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
        <div className={`${cardBg} backdrop-blur-md rounded-2xl p-6`}>
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <Droplets className="w-8 h-8 text-green-400" />
            {t.activeAlerts}
          </h2>
          <p className="text-green-400 mb-6">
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
      <div className={`min-h-screen ${themeClasses} flex items-center justify-center`}>
        <div className="text-center">
          <Activity className="w-16 h-16 animate-spin mx-auto mb-4" />
          <p className="text-xl">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${themeClasses} p-8`}>
      <div className="max-w-7xl mx-auto">
        <NavBar />
        {renderView()}
      </div>

      {showAddForm && <AddDataModal />}
      {showAIModal && <AIPredictionModal />}
      {showSettings && <SettingsModal />}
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