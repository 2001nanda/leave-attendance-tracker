import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getLeaveData } from '../utils/storage';
import LeaveModal from './LeaveModal';

export default function CalendarView({ onShowToast }) {
  const [selectedDate, setSelectedDate] = useState(null);
  const [leaveData, setLeaveData] = useState({});
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    loadLeaveData();
    window.addEventListener('storage', loadLeaveData);
    return () => window.removeEventListener('storage', loadLeaveData);
  }, []);

  const loadLeaveData = () => {
    setLeaveData(getLeaveData());
  };

  const handleModalClose = () => {
    setSelectedDate(null);
  };

  const handleModalSave = () => {
    loadLeaveData();
    onShowToast('Leave data saved successfully!', 'success');
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
  };

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const isToday = (date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const today = () => {
    setCurrentDate(new Date());
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = [];

  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), i));
  }

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="h-full w-full bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 text-white p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">{monthName}</h2>
          <div className="flex gap-2">
            <button
              onClick={prevMonth}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={today}
              className="px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors font-medium text-sm"
            >
              Today
            </button>
            <button
              onClick={nextMonth}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Day names */}
        <div className="grid grid-cols-7 gap-1">
          {dayNames.map(day => (
            <div key={day} className="text-center font-semibold text-sm py-2">
              {day}
            </div>
          ))}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-7 gap-3 h-full">
          {days.map((date, index) => {
            if (!date) {
              return <div key={`empty-${index}`} className="bg-gray-50 rounded-lg"></div>;
            }

            const dateKey = formatDateKey(date);
            const leaves = leaveData[dateKey] || [];
            const hasLeaves = leaves.length > 0;
            const isTodayDate = isToday(date);

            return (
              <div
                key={dateKey}
                onClick={() => handleDateClick(date)}
                className={`p-4 rounded-lg cursor-pointer transition-all hover:shadow-lg transform hover:scale-105 ${
                  hasLeaves
                    ? 'bg-red-100 border-2 border-red-400'
                    : isTodayDate
                    ? 'bg-yellow-100 border-2 border-yellow-400'
                    : 'bg-gray-50 border-2 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <div className="font-bold text-lg text-gray-900 mb-2">{date.getDate()}</div>
                {hasLeaves && (
                  <div className="text-[10px] font-bold text-red-700 leading-tight">
                    {leaves.map(l => `${l.name} (${l.type})`).join(', ')}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {selectedDate && (
        <LeaveModal
          date={selectedDate}
          onClose={handleModalClose}
          onSave={handleModalSave}
        />
      )}
    </div>
  );
}
