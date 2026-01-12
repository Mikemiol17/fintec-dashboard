# FinTec Dashboard

A dynamic financial dashboard built with React that displays real-time analytics based on user input.

## 🎯 Features

- **📊 Dynamic Dashboard** - Only shows data when users input it
- **📈 Real-time Analytics** - Forms update charts immediately  
- **🎯 Event System** - Components communicate without backend
- **💾 Local Storage** - Data persists across page refreshes
- **🐛 Debug Mode** - Console logging for development

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
git clone https://github.com/YOUR_USERNAME/fintec-dashboard.git
cd fintec-dashboard
npm install
```

### Running the App
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📱 Usage

1. **Add Financial Data**: Navigate to Analytics page and use the input forms to add expenses and income
2. **View Dashboard**: The Dashboard automatically updates to show your financial statistics
3. **Real-time Updates**: All changes are reflected immediately without page refresh
4. **Data Persistence**: Your data is saved locally and persists across sessions

## 🎨 Key Features

### Dynamic Dashboard
- Shows empty state when no data exists
- Displays Total Revenue, Total Expenses, Net Profit, Active Users
- Calculates profit margins automatically
- Responsive grid layout

### Interactive Analytics
- Add expenses with categories and amounts
- Add income with sources and amounts
- Real-time chart updates (Pie, Bar, Line charts)
- Form validation with user-friendly error messages

### Technical Implementation
- React functional components with hooks
- Custom event system for inter-component communication
- LocalStorage for data persistence
- Recharts for data visualization
- Tailwind CSS for styling

## 🔧 Development

### Project Structure
```
src/
├── components/          # Reusable components
├── pages/             # Main application pages
│   ├── Dashboard.jsx    # Dynamic dashboard with real-time updates
│   ├── Analytics.jsx    # Interactive forms and charts
│   └── ...            # Other pages
├── App.jsx            # Main application component
└── main.jsx           # Application entry point
```

### Key Technologies
- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Recharts** - Chart library
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript ES6+** - Modern JavaScript features

## 🐛 Debug Mode

The application includes comprehensive debugging:
- Console logging for all major operations
- Event system debugging
- State change tracking
- Form validation logging

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Collaboration

Built for university project demonstration and learning purposes. Perfect for understanding:
- React state management
- Component communication patterns
- Event-driven architecture
- Local storage implementation
- Chart integration

---

**Note**: This is a frontend-only implementation. Backend integration can be added for production use cases.
