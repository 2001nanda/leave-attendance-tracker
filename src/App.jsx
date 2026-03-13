import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Navbar from './components/Navbar';
import CalendarView from './components/CalendarView';
import { clearAllData } from './utils/storage';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const storedUsername = localStorage.getItem('username');
    
    if (loggedIn && storedUsername) {
      setIsLoggedIn(true);
      setUsername(storedUsername);
    }
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setUsername(localStorage.getItem('username'));
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    setIsLoggedIn(false);
    setUsername('');
    showToast('Logged out successfully', 'success');
  };

  const handleClearData = () => {
    clearAllData();
    showToast('All leave data cleared', 'success');
    // Force re-render of calendar
    window.location.reload();
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-50 overflow-hidden">
      <Navbar
        username={username}
        onLogout={handleLogout}
        onClearData={handleClearData}
      />
      
      <div className="flex-1 overflow-hidden p-6">
        <CalendarView onShowToast={showToast} />
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className={`toast ${toast.type}`}>
          <p className="font-semibold text-gray-900">{toast.message}</p>
        </div>
      )}
    </div>
  );
}
