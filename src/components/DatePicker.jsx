import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

export default function DatePicker({ value, onChange, label, color = 'blue' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(value ? new Date(value) : new Date());
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const daysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (month, year) => new Date(year, month, 1).getDay();

  const handlePrevMonth = (e) => {
    e.stopPropagation();
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = (e) => {
    e.stopPropagation();
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const handleDateClick = (day) => {
    const selectedDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    // Adjust for timezone offset to get YYYY-MM-DD
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const d = String(selectedDate.getDate()).padStart(2, '0');
    onChange(`${year}-${month}-${d}`);
    setIsOpen(false);
  };

  const monthName = viewDate.toLocaleString('default', { month: 'long' });
  const year = viewDate.getFullYear();
  const days = Array.from({ length: daysInMonth(viewDate.getMonth(), year) }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDayOfMonth(viewDate.getMonth(), year) }, (_, i) => i);

  const selectedDate = value ? new Date(value) : null;
  const isSelected = (day) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === viewDate.getMonth() &&
      selectedDate.getFullYear() === viewDate.getFullYear()
    );
  };

  const isToday = (day) => {
    const today = new Date();
    return (
      today.getDate() === day &&
      today.getMonth() === viewDate.getMonth() &&
      today.getFullYear() === viewDate.getFullYear()
    );
  };

  // Selection highlighting colors
  const activeBg = color === 'blue' ? 'bg-blue-600' : 'bg-indigo-600';
  const accentText = color === 'blue' ? 'text-blue-600' : 'text-indigo-600';
  const shadowColor = color === 'blue' ? 'shadow-blue-200' : 'shadow-indigo-200';

  return (
    <div className="relative flex-1" ref={containerRef}>
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">
          <Calendar className={`w-3 h-3 ${color === 'blue' ? 'text-blue-500' : 'text-indigo-500'}`} />
          {label}
        </label>
        <div
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full bg-white border-2 border-transparent hover:border-gray-200 rounded-2xl p-3 text-sm font-bold text-gray-700 shadow-sm outline-none transition-all cursor-pointer text-left flex items-center justify-between group ${isOpen ? 'ring-2 ring-blue-500 ring-opacity-20 border-blue-500' : ''}`}
        >
          <span>
            {value ? new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }) : 'Select Date'}
          </span>
          <Calendar className={`w-4 h-4 transition-colors ${isOpen ? accentText : 'text-gray-300 group-hover:text-gray-400'}`} />
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-full mt-2 left-0 right-0 min-w-[260px] bg-white rounded-3xl shadow-2xl border border-gray-100 z-[60] p-5 animate-scale-in overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between mb-5 px-1">
            <button 
              onClick={handlePrevMonth}
              className="p-2 hover:bg-gray-50 rounded-xl transition-all active:scale-95 text-gray-400 hover:text-gray-600"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-center">
              <span className="block font-black text-gray-800 text-sm uppercase tracking-wider">{monthName}</span>
              <span className="block text-[10px] font-bold text-gray-400">{year}</span>
            </div>
            <button 
              onClick={handleNextMonth}
              className="p-2 hover:bg-gray-50 rounded-xl transition-all active:scale-95 text-gray-400 hover:text-gray-600"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Day Names */}
          <div className="grid grid-cols-7 mb-3">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
              <div key={d} className="text-center text-[10px] font-black text-gray-300 uppercase">{d}</div>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-7 gap-1">
            {emptyDays.map(i => <div key={`empty-${i}`} className="h-9" />)}
            {days.map(day => (
              <button
                key={day}
                onClick={() => handleDateClick(day)}
                className={`h-9 w-9 flex items-center justify-center rounded-xl text-xs font-bold transition-all transform active:scale-90 ${
                  isSelected(day)
                    ? `${activeBg} text-white shadow-lg ${shadowColor}`
                    : isToday(day)
                    ? 'bg-blue-50 text-blue-700 border border-blue-100'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
          
          <button 
            onClick={(e) => {
                e.stopPropagation();
                const now = new Date();
                const year = now.getFullYear();
                const month = String(now.getMonth() + 1).padStart(2, '0');
                const d = String(now.getDate()).padStart(2, '0');
                onChange(`${year}-${month}-${d}`);
                setIsOpen(false);
            }}
            className="w-full mt-4 py-2 bg-gray-50 text-gray-500 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-gray-100 transition-all"
          >
            Today
          </button>
        </div>
      )}
    </div>
  );
}
