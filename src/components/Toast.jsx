import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast({ id, message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 5000); // Auto-close after 5 seconds

    return () => clearTimeout(timer);
  }, [id, onClose]);

  const config = {
    success: {
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
      text: 'text-emerald-900'
    },
    error: {
      icon: <AlertCircle className="w-5 h-5 text-pink-500" />,
      bg: 'bg-pink-50',
      border: 'border-pink-100',
      text: 'text-pink-900'
    },
    info: {
        icon: <AlertCircle className="w-5 h-5 text-blue-500" />,
        bg: 'bg-blue-50',
        border: 'border-blue-100',
        text: 'text-blue-900'
    }
  };

  const { icon, bg, border, text } = config[type] || config.info;

  return (
    <div className={`flex items-center gap-3 p-4 pr-12 rounded-2xl border ${bg} ${border} shadow-xl animate-slide-up relative backdrop-blur-md bg-opacity-90 min-w-[300px]`}>
      <div className="flex-shrink-0">
        {icon}
      </div>
      <p className={`text-sm font-bold ${text}`}>
        {message}
      </p>
      <button 
        onClick={() => onClose(id)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 rounded-lg transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
