const LEAVE_DATA_KEY = 'leaveTrackerData';

export const getLeaveData = () => {
  try {
    const data = localStorage.getItem(LEAVE_DATA_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error reading leave data:', error);
    return {};
  }
};

export const saveLeaveData = (data) => {
  try {
    localStorage.setItem(LEAVE_DATA_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving leave data:', error);
  }
};

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const addLeave = (date, name) => {
  const data = getLeaveData();
  const dateStr = formatDate(date);
  
  if (!data[dateStr]) {
    data[dateStr] = [];
  }
  
  if (!data[dateStr].includes(name)) {
    data[dateStr].push(name);
  }
  
  saveLeaveData(data);
  return data;
};

export const removeLeave = (date, name) => {
  const data = getLeaveData();
  const dateStr = formatDate(date);
  
  if (data[dateStr]) {
    data[dateStr] = data[dateStr].filter(n => n !== name);
    if (data[dateStr].length === 0) {
      delete data[dateStr];
    }
  }
  
  saveLeaveData(data);
  return data;
};

export const clearAllData = () => {
  try {
    localStorage.removeItem(LEAVE_DATA_KEY);
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};

export const getLeaveForDate = (date) => {
  const data = getLeaveData();
  const dateStr = formatDate(date);
  return data[dateStr] || [];
};
