import React, { useState } from "react";

export default function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      message: "Invoice #INV-2024-001 paid",
      time: "5 minutes ago",
      type: "success",
      icon: "✓",
    },
    {
      id: 2,
      message: "New employee payment scheduled",
      time: "1 hour ago",
      type: "info",
      icon: "ℹ",
    },
    {
      id: 3,
      message: "Budget alert: Marketing exceeded by 15%",
      time: "3 hours ago",
      type: "warning",
      icon: "⚠",
    },
    {
      id: 4,
      message: "Monthly report ready for review",
      time: "1 day ago",
      type: "info",
      icon: "📊",
    },
  ]);

  const [settings, setSettings] = useState({
    emailNotifications: true,
    twoFactorAuth: false,
    darkMode: false,
    dataExport: false,
  });

  const settingsOptions = [
    { label: "Email Notifications", key: "emailNotifications", icon: "📧" },
    { label: "Two-Factor Authentication", key: "twoFactorAuth", icon: "🔐" },
    { label: "Dark Mode", key: "darkMode", icon: "🌙" },
    { label: "Data Export", key: "dataExport", icon: "💾" },
  ];

  const toggleSetting = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const removeNotification = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case "success":
        return "bg-green-100 border-green-500";
      case "warning":
        return "bg-amber-100 border-amber-500";
      case "error":
        return "bg-red-100 border-red-500";
      default:
        return "bg-blue-100 border-blue-500";
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span className="text-3xl">💰</span>
          <h1 className="text-2xl font-bold text-blue-600">FinTec</h1>
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center gap-6">
          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowSettings(false);
              }}
              className="relative p-2 text-gray-600 hover:text-blue-600 transition-all hover:bg-gray-100 rounded-lg"
              title="Notifications"
            >
              <span className="text-2xl">🔔</span>
              {notifications.length > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {notifications.length}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50 animate-slide-in">
                <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-blue-100">
                  <h3 className="font-bold text-gray-900">Notifications</h3>
                  <p className="text-xs text-gray-600">
                    You have {notifications.length} new notifications
                  </p>
                </div>

                <div className="max-h-96 overflow-y-auto">
                  {notifications.length > 0 ? (
                    <div className="divide-y divide-gray-200">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 border-l-4 ${getNotificationColor(
                            notification.type
                          )} hover:bg-gray-50 transition-all cursor-pointer`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3 flex-1">
                              <span className="text-lg">{notification.icon}</span>
                              <div>
                                <p className="text-sm font-semibold text-gray-900">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-gray-600 mt-1">
                                  {notification.time}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => removeNotification(notification.id)}
                              className="text-gray-400 hover:text-red-600 text-lg ml-2"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-gray-600">No notifications</p>
                    </div>
                  )}
                </div>

                <div className="p-4 border-t border-gray-200 bg-gray-50">
                  <button className="w-full py-2 text-blue-600 hover:text-blue-700 font-semibold text-sm">
                    View All Notifications →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Settings Gear */}
          <div className="relative">
            <button
              onClick={() => {
                setShowSettings(!showSettings);
                setShowNotifications(false);
              }}
              className="p-2 text-gray-600 hover:text-blue-600 transition-all hover:bg-gray-100 rounded-lg"
              title="Settings"
            >
              <span className="text-2xl">⚙️</span>
            </button>

            {/* Settings Dropdown */}
            {showSettings && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50 animate-slide-in">
                <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-purple-100">
                  <h3 className="font-bold text-gray-900">Settings</h3>
                  <p className="text-xs text-gray-600">Manage your preferences</p>
                </div>

                <div className="p-4 space-y-4">
                  {/* Settings Toggles */}
                  {settingsOptions.map((option) => (
                    <div
                      key={option.key}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{option.icon}</span>
                        <label className="text-sm font-medium text-gray-900 cursor-pointer">
                          {option.label}
                        </label>
                      </div>
                      <button
                        onClick={() => toggleSetting(option.key)}
                        className={`relative w-10 h-6 rounded-full transition-all ${
                          settings[option.key]
                            ? "bg-green-600"
                            : "bg-gray-300"
                        }`}
                        title={`Toggle ${option.label}`}
                      >
                        <div
                          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                            settings[option.key] ? "right-1" : "left-1"
                          }`}
                        ></div>
                      </button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 p-4 space-y-2">
                  <button className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-sm transition-all">
                    ✓ Save Changes
                  </button>
                  <button className="w-full py-2 px-4 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 font-semibold text-sm transition-all">
                    👤 View Profile
                  </button>
                </div>

                <div className="border-t border-gray-200 p-4">
                  <button className="w-full py-2 text-red-600 hover:text-red-700 font-semibold text-sm">
                    🚪 Logout
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Avatar */}
          <div
            className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold cursor-pointer hover:shadow-lg transition-all"
            title="User Profile"
          >
            JD
          </div>
        </div>
      </div>
    </header>
  );
}