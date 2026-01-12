import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Predictions from "./pages/Predictions";
import BusinessHub from "./pages/BusinessHub";
import FinTecModules from "./pages/FinTecModules";
import Tutorials from "./pages/Tutorials";
import CyberSecurity from "./pages/CyberSecurity";
import RevenueModel from "./pages/RevenueModel";
import Footer from "./components/Footer";

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  // Listen for navigation events from child components
  useEffect(() => {
    const handleNavigation = (event) => {
      console.log('Navigation event received:', event.detail);
      setCurrentPage(event.detail);
    };

    window.addEventListener('navigateToPage', handleNavigation);
    return () => window.removeEventListener('navigateToPage', handleNavigation);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "analytics":
        return <Analytics />;
      case "predictions":
        return <Predictions />;
      case "business":
        return <BusinessHub />;
      case "modules":
        return <FinTecModules />;
      case "tutorials":
        return <Tutorials />;
      case "cybersecurity":
        return <CyberSecurity />;
      case "revenue":
        return <RevenueModel />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      {/* Navigation tabs */}
      <nav className="sticky top-16 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-4 overflow-x-auto">
          {[
            { name: "Dashboard", icon: "📊", key: "dashboard" },
            { name: "Analytics", icon: "📈", key: "analytics" },
            { name: "Predictions", icon: "🔮", key: "predictions" },
            { name: "Business", icon: "🏢", key: "business" },
            { name: "Modules", icon: "🔧", key: "modules" },
            { name: "Tutorials", icon: "📚", key: "tutorials" },
            { name: "CyberSec", icon: "🔒", key: "cybersecurity" },
            { name: "Revenue", icon: "💰", key: "revenue" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setCurrentPage(tab.key)}
              className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                currentPage === tab.key
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab.icon} {tab.name}
            </button>
          ))}
        </div>
      </nav>

      {/* Main content area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {renderPage()}
      </main>

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}