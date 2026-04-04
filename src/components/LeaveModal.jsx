import React, { useState, useEffect } from 'react';
import { X, Check, Info } from 'lucide-react';
import { getLeaveForDate, addLeave, removeLeave } from '../utils/storage';

const NAMES_LIST = ['Nanda', 'Avinash', 'Punith', 'Rajini', 'Nani'];

export default function LeaveModal({ date, onClose, onSave }) {
  const [selectedLeaves, setSelectedLeaves] = useState([]);

  useEffect(() => {
    if (date) {
      const existingLeaves = getLeaveForDate(date);
      setSelectedLeaves(existingLeaves);
    }
  }, [date]);

  const handleToggleName = (name) => {
    setSelectedLeaves(prev => {
      const exists = prev.find(l => l.name === name);
      if (exists) {
        return prev.filter(l => l.name !== name);
      } else {
        return [...prev, { name, type: 'CL' }];
      }
    });
  };

  const handleChangeType = (name, type) => {
    setSelectedLeaves(prev =>
      prev.map(l => l.name === name ? { ...l, type } : l)
    );
  };

  const handleSave = () => {
    const existingLeaves = getLeaveForDate(date);
    
    // Remove leaves that were unchecked
    existingLeaves.forEach(oldLeave => {
      if (!selectedLeaves.find(l => l.name === oldLeave.name)) {
        removeLeave(date, oldLeave.name);
      }
    });

    // Add or Update leaves
    selectedLeaves.forEach(newLeave => {
      addLeave(date, newLeave.name, newLeave.type);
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
          {/* Leave Info */}
          <div className="mb-6 grid grid-cols-4 gap-2">
            <div className="bg-purple-50 p-2 rounded-lg text-center border border-purple-100">
              <p className="text-[10px] uppercase font-bold text-purple-600">CL Limit</p>
              <p className="text-sm font-bold text-gray-800">6 D</p>
            </div>
            <div className="bg-pink-50 p-2 rounded-lg text-center border border-pink-100">
              <p className="text-[10px] uppercase font-bold text-pink-600">SL Limit</p>
              <p className="text-sm font-bold text-gray-800">7 D</p>
            </div>
            <div className="bg-emerald-50 p-2 rounded-lg text-center border border-emerald-100">
              <p className="text-[10px] uppercase font-bold text-emerald-600">Holiday</p>
              <p className="text-sm font-bold text-gray-800">PH</p>
            </div>
            <div className="bg-indigo-50 p-2 rounded-lg text-center border border-indigo-100">
              <p className="text-[10px] uppercase font-bold text-indigo-600">Total</p>
              <p className="text-sm font-bold text-gray-800">13 D</p>
            </div>
          </div>

          <p className="text-gray-600 text-sm font-medium mb-4">Select employees and leave type:</p>
          
          <div className="space-y-3 max-h-72 overflow-y-auto pr-2 custom-scrollbar">
            {NAMES_LIST.map(name => {
              const selectedLeave = selectedLeaves.find(l => l.name === name);
              const isSelected = !!selectedLeave;

              return (
                <div 
                  key={name}
                  className={`p-3 border-2 rounded-xl transition-all duration-200 ${
                    isSelected 
                      ? 'border-purple-500 bg-purple-50 shadow-sm' 
                      : 'border-gray-100 hover:border-gray-300'
                  }`}
                >
                  <label className="flex items-center cursor-pointer mb-2">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleToggleName(name)}
                      className="w-5 h-5 text-purple-600 rounded-md border-gray-300 focus:ring-purple-500 cursor-pointer transition-all"
                    />
                    <span className={`ml-3 font-semibold transition-colors ${isSelected ? 'text-purple-900' : 'text-gray-700'}`}>
                      {name}
                    </span>
                  </label>

                  {isSelected && (
                    <div className="flex gap-4 ml-8 animate-slide-down">
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name={`type-${name}`}
                          checked={selectedLeave.type === 'CL'}
                          onChange={() => handleChangeType(name, 'CL')}
                          className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500 cursor-pointer"
                        />
                        <span className="text-xs font-medium text-gray-600 group-hover:text-purple-700 transition-colors">
                          Casual (CL)
                        </span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name={`type-${name}`}
                          checked={selectedLeave.type === 'SL'}
                          onChange={() => handleChangeType(name, 'SL')}
                          className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500 cursor-pointer"
                        />
                        <span className="text-xs font-medium text-gray-600 group-hover:text-pink-700 transition-colors">
                          Sick (SL)
                        </span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name={`type-${name}`}
                          checked={selectedLeave.type === 'PH'}
                          onChange={() => handleChangeType(name, 'PH')}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 cursor-pointer"
                        />
                        <span className="text-xs font-medium text-gray-600 group-hover:text-blue-700 transition-colors">
                          Holiday (PH)
                        </span>
                      </label>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {selectedLeaves.length > 0 && (
            <div className="mt-6 p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-100 flex items-start gap-3">
              <Info className="w-4 h-4 text-blue-500 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-blue-900 mb-1">Selected Summary:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedLeaves.map(l => (
                    <span key={l.name} className="px-2 py-0.5 bg-white border border-blue-200 rounded text-[10px] font-bold text-blue-700">
                      {l.name} ({l.type})
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex gap-3 rounded-b-2xl border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border-2 border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-100 hover:border-gray-300 transition-all active:scale-95"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-xl hover:shadow-lg shadow-purple-200 active:scale-95 transition-all duration-200"
          >
            <Check className="w-4 h-4" />
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
