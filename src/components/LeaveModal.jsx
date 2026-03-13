import React, { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { getLeaveForDate, addLeave, removeLeave } from '../utils/storage';

const NAMES_LIST = ['Nanda', 'Avinash', 'Punith', 'Rajini', 'Nani'];

export default function LeaveModal({ date, onClose, onSave }) {
  const [selectedNames, setSelectedNames] = useState([]);

  useEffect(() => {
    console.log('Modal opened with date:', date);
    if (date) {
      const existingLeaves = getLeaveForDate(date);
      console.log('Existing leaves:', existingLeaves);
      setSelectedNames(existingLeaves);
    }
  }, [date]);

  const handleToggleName = (name) => {
    setSelectedNames(prev =>
      prev.includes(name)
        ? prev.filter(n => n !== name)
        : [...prev, name]
    );
  };

  const handleSave = () => {
    console.log('Saving leaves:', selectedNames);
    const existingLeaves = getLeaveForDate(date);
    
    // Remove leaves that were unchecked
    existingLeaves.forEach(name => {
      if (!selectedNames.includes(name)) {
        removeLeave(date, name);
      }
    });

    // Add new leaves
    selectedNames.forEach(name => {
      if (!existingLeaves.includes(name)) {
        addLeave(date, name);
      }
    });

    onSave();
    onClose();
  };

  if (!date) return null;

  const dateStr = date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-scale-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div>
            <h2 className="text-xl font-bold text-white">Mark Leave</h2>
            <p className="text-purple-100 text-sm">{dateStr}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-gray-600 text-sm font-medium mb-4">Select employees on leave:</p>
          
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {NAMES_LIST.map(name => (
              <label
                key={name}
                className="flex items-center p-3 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 cursor-pointer transition-all"
              >
                <input
                  type="checkbox"
                  checked={selectedNames.includes(name)}
                  onChange={() => handleToggleName(name)}
                  className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500 cursor-pointer"
                />
                <span className="ml-3 font-medium text-gray-700">{name}</span>
              </label>
            ))}
          </div>

          {selectedNames.length > 0 && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-xs font-semibold text-blue-900 mb-1">Selected:</p>
              <p className="text-sm text-blue-800">{selectedNames.join(', ')}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex gap-3 rounded-b-2xl border-t border-gray-200">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            <Check className="w-4 h-4" />
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
