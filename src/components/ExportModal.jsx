import React, { useState } from 'react';
import { X, FileDown, Calendar, ArrowRight, Table, ChevronLeft, Eye } from 'lucide-react';
import * as XLSX from 'xlsx';
import { getLeaveData } from '../utils/storage';
import DatePicker from './DatePicker';

const NAMES_LIST = ['Nanda', 'Avinash', 'Punith', 'Rajini', 'Nani'];

export default function ExportModal({ onClose, onShowToast }) {
  const [exportType, setExportType] = useState('month'); // month, year, custom
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showReport, setShowReport] = useState(false);
  const [aggregatedData, setAggregatedData] = useState([]);
  const [reportTitle, setReportTitle] = useState('');
  const [reportPeriod, setReportPeriod] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  const getAggregatedData = () => {
    const data = getLeaveData();
    let finalStartDate, finalEndDate;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (exportType === 'month') {
      finalStartDate = new Date(today.getFullYear(), today.getMonth(), 1);
      finalEndDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      finalEndDate.setHours(23, 59, 59, 999);
    } else if (exportType === 'year') {
      finalStartDate = new Date(today.getFullYear(), 0, 1);
      finalEndDate = new Date(today.getFullYear(), 11, 31);
      finalEndDate.setHours(23, 59, 59, 999);
    } else {
      if (!startDate || !endDate) return null;
      finalStartDate = new Date(startDate);
      finalStartDate.setHours(0, 0, 0, 0);
      finalEndDate = new Date(endDate);
      finalEndDate.setHours(23, 59, 59, 999);
    }

    if (isNaN(finalStartDate.getTime()) || isNaN(finalEndDate.getTime())) return null;

    // Statistics aggregation
    const stats = {};
    NAMES_LIST.forEach(name => {
      stats[name] = { CL: 0, SL: 0, PH: 0, Total: 0 };
    });

    Object.keys(data).forEach(dateStr => {
      const date = new Date(dateStr);
      date.setHours(0, 0, 0, 0);
      
      if (date >= finalStartDate && date <= finalEndDate) {
        data[dateStr].forEach(leave => {
          if (!stats[leave.name]) {
            stats[leave.name] = { CL: 0, SL: 0, PH: 0, Total: 0 };
          }
          if (stats[leave.name][leave.type] !== undefined) {
             stats[leave.name][leave.type]++;
             stats[leave.name].Total++;
          }
        });
      }
    });

    const df = (d) => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const title = `${df(finalStartDate)} to ${df(finalEndDate)}`;

    return { 
      stats: Object.keys(stats).map(name => ({ name, ...stats[name] })),
      title,
      period: { start: finalStartDate, end: finalEndDate }
    };
  };

  const handleShowReport = () => {
    const data = getAggregatedData();
    if (!data) {
      onShowToast('Please select valid start and end dates.', 'error');
      return;
    }
    setAggregatedData(data.stats);
    setReportTitle(data.title);
    setReportPeriod(data.period);
    setShowReport(true);
  };

  const handleExport = () => {
    setIsExporting(true);
    try {
      const data = showReport ? { stats: aggregatedData, period: reportPeriod } : getAggregatedData();
      if (!data) {
        onShowToast('Please select valid start and end dates.', 'error');
        setIsExporting(false);
        return;
      }

      const excelData = data.stats.map(row => ({
        'Employee Name': row.name,
        'Casual Leave (CL)': row.CL,
        'Sick Leave (SL)': row.SL,
        'Paid Holiday (PH)': row.PH,
        'Total Leaves': row.Total
      }));

      const ws = XLSX.utils.json_to_sheet(excelData);
      const maxWidth = excelData.reduce((w, r) => Math.max(w, r['Employee Name'].length), 15);
      ws['!cols'] = [{ wch: maxWidth + 5 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 15 }];

      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Leave Summary');
      
      // Generate output using Base64 for maximum compatibility with naming/extensions
      const df = (d) => d.toISOString().split('T')[0];
      const fileName = `Leave_Report_${df(data.period.start)}.xlsx`;
      
      const b64 = XLSX.write(wb, { bookType: 'xlsx', type: 'base64' });
      const dataUri = 'data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,' + b64;
      
      const link = document.createElement('a');
      link.href = dataUri;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Success feedback with explicit instructions
      onShowToast(`Report generated! Look for "${fileName}" in your downloads.`, 'success');
    } catch (error) {
      console.error('Export failed:', error);
      onShowToast('Failed to generate Excel file. Check console.', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in backdrop-blur-sm">
      <div className={`bg-white rounded-3xl shadow-2xl animate-scale-in border border-gray-100 relative transition-all duration-300 ${showReport ? 'max-w-xl w-full' : 'max-w-md w-full'}`}>
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-6 flex items-center justify-between rounded-t-[1.4rem]">
          <div className="flex items-center gap-3">
             <div className="bg-white bg-opacity-20 p-2 rounded-xl">
               {showReport ? <Table className="text-white w-6 h-6" /> : <FileDown className="text-white w-6 h-6" />}
             </div>
             <div>
               <h2 className="text-xl font-bold text-white leading-tight">
                 {showReport ? 'Summary Report' : 'Export Report'}
               </h2>
               <p className="text-blue-100 text-xs font-medium">
                 {showReport ? reportTitle : 'Generate and download summaries'}
               </p>
             </div>
          </div>
          <button 
            onClick={onClose} 
            className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8">
          {!showReport ? (
            /* Selection View */
            <div className="animate-fade-in">
              <div className="space-y-4 mb-8">
                {[
                  { id: 'month', label: 'This Month' },
                  { id: 'year', label: 'This Year' },
                  { id: 'custom', label: 'Custom Date Range' }
                ].map(type => (
                  <label 
                    key={type.id}
                    className={`flex items-center p-4 border-2 rounded-2xl cursor-pointer transition-all duration-200 group ${
                      exportType === type.id 
                        ? 'border-blue-500 bg-blue-50 shadow-sm' 
                        : 'border-gray-50 hover:border-gray-200 bg-gray-50 bg-opacity-50'
                    }`}
                  >
                    <input 
                      type="radio"
                      name="exportType"
                      checked={exportType === type.id}
                      onChange={() => setExportType(type.id)}
                      className="w-5 h-5 text-blue-600 focus:ring-blue-500 border-gray-300 transition-all"
                    />
                    <div className="ml-4">
                      <span className={`block font-bold transition-colors ${exportType === type.id ? 'text-blue-900' : 'text-gray-700 group-hover:text-gray-900'}`}>
                        {type.label}
                      </span>
                    </div>
                  </label>
                ))}
              </div>

              {exportType === 'custom' && (
                <div className="mb-8 animate-slide-down">
                  <div className="flex items-center gap-4 bg-gray-50 p-6 rounded-3xl border-2 border-gray-100 overflow-visible">
                    <DatePicker label="From" value={startDate} onChange={setStartDate} color="blue" />
                    <div className="flex items-end pb-3 text-gray-300">
                      <ArrowRight className="w-6 h-6" />
                    </div>
                    <DatePicker label="To" value={endDate} onChange={setEndDate} color="indigo" />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={handleShowReport}
                  className="flex items-center justify-center gap-2 px-6 py-4 border-2 border-blue-100 text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all active:scale-95 shadow-sm"
                >
                  <Eye className="w-5 h-5" />
                  View UI
                </button>
                <button 
                  onClick={handleExport}
                  disabled={isExporting}
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-2xl hover:shadow-xl hover:shadow-blue-200 transform active:scale-95 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FileDown className={`w-5 h-5 ${isExporting ? 'animate-bounce' : ''}`} />
                  {isExporting ? 'Generating...' : 'Download'}
                </button>
              </div>
            </div>
          ) : (
            /* Report View */
            <div className="animate-fade-in">
              <div className="overflow-hidden rounded-2xl border border-gray-100 mb-8 max-h-[400px] overflow-y-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-50 sticky top-0 z-10">
                    <tr>
                      <th className="p-4 text-[10px] font-black text-gray-400 uppercase tracking-wider">Employee</th>
                      <th className="p-4 text-[10px] font-black text-gray-400 uppercase tracking-wider text-center">CL</th>
                      <th className="p-4 text-[10px] font-black text-gray-400 uppercase tracking-wider text-center">SL</th>
                      <th className="p-4 text-[10px] font-black text-gray-400 uppercase tracking-wider text-center">PH</th>
                      <th className="p-4 text-[10px] font-black text-gray-400 uppercase tracking-wider text-center">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {aggregatedData.map((row, idx) => (
                      <tr key={row.name} className={`hover:bg-blue-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                        <td className="p-4">
                          <span className="font-bold text-gray-800 text-sm">{row.name}</span>
                        </td>
                        <td className="p-4 text-center">
                          <span className={`inline-block px-2 py-1 rounded-lg text-xs font-bold ${row.CL > 0 ? 'bg-purple-100 text-purple-700' : 'text-gray-300'}`}>
                            {row.CL}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <span className={`inline-block px-2 py-1 rounded-lg text-xs font-bold ${row.SL > 0 ? 'bg-pink-100 text-pink-700' : 'text-gray-300'}`}>
                            {row.SL}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <span className={`inline-block px-2 py-1 rounded-lg text-xs font-bold ${row.PH > 0 ? 'bg-emerald-100 text-emerald-700' : 'text-gray-300'}`}>
                            {row.PH}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-lg text-xs font-black">
                            {row.Total}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setShowReport(false)}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl hover:bg-gray-200 transition-all active:scale-95"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back
                </button>
                <button 
                  onClick={handleExport}
                  disabled={isExporting}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-2xl hover:shadow-xl hover:shadow-blue-200 transform active:scale-95 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FileDown className={`w-5 h-5 ${isExporting ? 'animate-bounce' : ''}`} />
                  {isExporting ? 'Excel' : 'Excel'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
