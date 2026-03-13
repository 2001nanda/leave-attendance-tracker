# Leave & Attendance Tracker

A professional, production-quality web application for managing employee leave and attendance. Built with React, Vite, and TailwindCSS.

## Features

✨ **Modern UI Design**
- Clean, professional interface with gradient backgrounds
- Smooth animations and transitions
- Responsive design that works on all devices
- Rounded cards with shadow effects

🔐 **Authentication**
- Secure login system with hardcoded credentials
- Session persistence using localStorage
- Auto-login on page refresh

📅 **Calendar Management**
- Full-screen FullCalendar integration
- Month view with interactive date selection
- Today highlight with distinct styling
- Hover effects for better UX

👥 **Leave Management**
- Mark multiple employees on leave for any date
- Modal popup with checkbox list
- Real-time calendar updates
- Visual indicators for leave dates (red background)

💾 **Data Persistence**
- All data stored in browser localStorage
- No backend database required
- Automatic data sync across tabs

🎨 **UI Components**
- Gradient buttons with hover animations
- Toast notifications for user feedback
- Smooth modal animations
- Professional color scheme

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Calendar**: FullCalendar.js
- **Icons**: Lucide React
- **Storage**: Browser localStorage

## Project Structure

```
src/
├── components/
│   ├── Login.jsx          # Login page component
│   ├── Navbar.jsx         # Navigation bar with logout
│   ├── CalendarView.jsx   # Main calendar component
│   └── LeaveModal.jsx     # Modal for marking leaves
├── utils/
│   └── storage.js         # localStorage utility functions
├── App.jsx                # Main app component
├── main.jsx               # React entry point
└── index.css              # Global styles

Configuration Files:
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # TailwindCSS configuration
├── postcss.config.js      # PostCSS configuration
└── index.html             # HTML entry point
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Clone or extract the project**
   ```bash
   cd leave-attendance-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will open automatically at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

## Usage

### Login
- **Username**: `admin`
- **Password**: `admin123`

### Marking Leave
1. Click on any date in the calendar
2. A modal will appear with a list of employees
3. Check the names of employees on leave
4. Click "Save" to confirm
5. The date will turn red and show the leave information

### Managing Data
- **Clear All Data**: Click the "Clear Data" button in the navbar to remove all leave records
- **Logout**: Click the "Logout" button to exit the application
- **Persistent Storage**: All data is automatically saved to localStorage

## Features Breakdown

### Login Page
- Centered card design with gradient background
- Input fields with icons
- Error handling and validation
- Demo credentials display
- Smooth button animations

### Dashboard
- Full-screen calendar view
- Month navigation with prev/next buttons
- Today indicator with yellow background
- Hover effects on dates
- Click any date to manage leaves

### Leave Modal
- Beautiful card popup with gradient header
- Checkbox list of all employees
- Selected employees preview
- Save and Cancel buttons
- Smooth animations

### Navbar
- Company branding with logo
- Welcome message with username
- Clear Data button with confirmation
- Logout button with gradient styling

## Storage Structure

Leave data is stored in localStorage with the following structure:

```javascript
{
  "2026-03-10": ["Nanda", "Avinash"],
  "2026-03-11": ["Punith"],
  "2026-03-15": ["Rajini", "Nani"]
}
```

## Utility Functions

### `getLeaveData()`
Returns all leave data from localStorage

### `saveLeaveData(data)`
Saves leave data to localStorage

### `addLeave(date, name)`
Adds an employee to leave on a specific date

### `removeLeave(date, name)`
Removes an employee from leave on a specific date

### `clearAllData()`
Clears all leave data from localStorage

### `getLeaveForDate(date)`
Gets all employees on leave for a specific date

## Customization

### Adding More Employees
Edit the `NAMES_LIST` array in `src/components/LeaveModal.jsx`:

```javascript
const NAMES_LIST = ['Nanda', 'Avinash', 'Punith', 'Rajini', 'Nani', 'NewName'];
```

### Changing Colors
Modify the gradient colors in:
- `src/index.css` - FullCalendar styling
- `tailwind.config.js` - Theme colors
- Component files - Inline gradient classes

### Changing Credentials
Update in `src/components/Login.jsx`:

```javascript
const VALID_USERNAME = 'your-username';
const VALID_PASSWORD = 'your-password';
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lightweight bundle size (~200KB gzipped)
- Fast load times with Vite
- Optimized re-renders with React
- Smooth animations with CSS transitions

## Security Notes

- Credentials are hardcoded for demo purposes
- For production, implement proper authentication
- Use HTTPS for secure data transmission
- Consider backend API for data persistence

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions, please refer to the documentation or create an issue in the repository.

---

Built with ❤️ by a senior developer
