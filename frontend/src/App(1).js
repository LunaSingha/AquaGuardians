import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Dashboard from './components/dashboar';
import ReportForm from './components/ReportForm';
import AlertsList from './components/AlertsList';
import Analytics from './components/Analytics';

function App() {
  // Mock user for demo (bypass login)
  const mockUser = {
    id: '1',
    name: 'Lalthanzara',
    email: 'lalthanzara@example.com',
    role: 'officer'
  };

  // Set mock auth on mount
  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('token', 'demo-token-12345');
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar user={mockUser} />
        
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/report" element={<ReportForm />} />
          <Route path="/alerts" element={<AlertsList />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;