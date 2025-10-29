import React from 'react';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">🌊</span>
            <h1 className="text-xl font-bold">Aqua Guardians</h1>
          </div>

          <div className="flex items-center space-x-6">
            <div className="text-sm">
              <span className="opacity-75">Welcome, </span>
              <span className="font-semibold">{user.name}</span>
              {user.role === 'officer' && (
                <span className="ml-2 px-2 py-1 bg-blue-700 rounded text-xs">
                  Health Officer
                </span>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
