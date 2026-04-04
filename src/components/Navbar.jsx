import React from 'react';
import { LogOut, Trash2, FileDown } from 'lucide-react';

export default function Navbar({ username, onLogout, onClearData, onExport }) {
  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all leave data? This action cannot be undone.')) {
      onClearData();
    }
  };

  return (
    <nav className="bg-white shadow-lg border-b-4 border-gradient-to-r from-purple-600 to-pink-500">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">LA</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Leave Tracker</h1>
            <p className="text-xs text-gray-500">Attendance Management</p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-900">Welcome</p>
            <p className="text-xs text-gray-500 capitalize">{username}</p>
          </div>

          {/* Download Report Button */}
          <button
            onClick={onExport}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium text-sm"
            title="Download Leave Report"
          >
            <FileDown className="w-4 h-4" />
            <span>Download Report</span>
          </button>

          {/* Clear Data Button */}
          <button
            onClick={handleClearData}
            className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium text-sm"
            title="Clear all leave data"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear Data</span>
          </button>

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-medium text-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
