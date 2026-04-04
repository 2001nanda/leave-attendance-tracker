import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Navbar from './components/Navbar';
import CalendarView from './components/CalendarView';
import ExportModal from './components/ExportModal';
import Toast from './components/Toast';
import { clearAllData } from './utils/storage';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [toasts, setToasts] = useState([]);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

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
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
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
        onExport={() => setIsExportModalOpen(true)}
      />
      
      <div className="flex-1 overflow-hidden p-6">
        <CalendarView onShowToast={showToast} />
      </div>

      {/* Toast Container */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
        {toasts.map(t => (
          <Toast 
            key={t.id}
            {...t}
            onClose={removeToast}
          />
        ))}
      </div>

      {isExportModalOpen && (
        <ExportModal 
          onClose={() => setIsExportModalOpen(false)} 
          onShowToast={showToast}
        />
      )}
    </div>
  );
}
