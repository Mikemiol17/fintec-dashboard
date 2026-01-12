import React, { useState } from "react";

export default function CyberSecurity() {
  const [securityScore, setSecurityScore] = useState(78);
  const [selectedTool, setSelectedTool] = useState(null);

  const securityTools = [
    {
      id: 1,
      name: "Password Strength Checker",
      icon: "🔐",
      description: "Analyze password strength and get recommendations",
      status: "Active",
      color: "blue",
    },
    {
      id: 2,
      name: "Encryption Manager",
      icon: "🔑",
      description: "Manage and monitor data encryption across systems",
      status: "Active",
      color: "green",
    },
    {
      id: 3,
      name: "Threat Detection",
      icon: "⚠️",
      description: "Real-time monitoring for suspicious activities",
      status: "Alert",
      color: "red",
    },
    {
      id: 4,
      name: "Access Control",
      icon: "👥",
      description: "Manage user permissions and role-based access",
      status: "Active",
      color: "purple",
    },
    {
      id: 5,
      name: "Audit Logs",
      icon: "📋",
      description: "Complete logging of all system activities",
      status: "Active",
      color: "amber",
    },
    {
      id: 6,
      name: "Vulnerability Scanner",
      icon: "🔍",
      description: "Scan for security vulnerabilities and gaps",
      status: "Scanning",
      color: "cyan",
    },
  ];

  const threats = [
    { threat: "Unauthorized Access Attempt", level: "High", time: "2 min ago" },
    { threat: "Suspicious Login Activity", level: "Medium", time: "15 min ago" },
    { threat: "Unusual Data Transfer", level: "Medium", time: "1 hour ago" },
    { threat: "Failed Authentication Attempts", level: "Low", time: "3 hours ago" },
  ];

  const securityChecks = [
    { name: "Firewall Status", status: "Protected", value: 100 },
    { name: "SSL Certificate", status: "Valid", value: 100 },
    { name: "Data Backup", status: "Updated", value: 100 },
    { name: "Multi-Factor Auth", status: "Enabled", value: 95 },
    { name: "Intrusion Detection", status: "Active", value: 90 },
    { name: "Compliance Status", status: "Compliant", value: 88 },
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: "bg-blue-100 border-blue-500 text-blue-700",
      green: "bg-green-100 border-green-500 text-green-700",
      red: "bg-red-100 border-red-500 text-red-700",
      purple: "bg-purple-100 border-purple-500 text-purple-700",
      amber: "bg-amber-100 border-amber-500 text-amber-700",
      cyan: "bg-cyan-100 border-cyan-500 text-cyan-700",
    };
    return colors[color] || colors.blue;
  };

  const getStatusColor = (status) => {
    if (status === "Active") return "bg-green-100 text-green-800";
    if (status === "Alert") return "bg-red-100 text-red-800";
    return "bg-amber-100 text-amber-800";
  };

  const getThreatColor = (level) => {
    if (level === "High") return "bg-red-100 text-red-800";
    if (level === "Medium") return "bg-amber-100 text-amber-800";
    return "bg-green-100 text-green-800";
  };

  return (
    <div className="animate-slide-in">
      <h1 className="text-5xl font-bold mb-8">🔒 Cybersecurity Center</h1>

      {/* Security Score */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-xl mb-8 shadow-lg">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm opacity-90 mb-2">Overall Security Score</p>
            <h1 className="text-6xl font-bold mb-2">{securityScore}/100</h1>
            <p className="opacity-90">✅ Your system is secure</p>
          </div>
          <div className="relative w-40 h-40">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={`${(securityScore / 100) * 251.2} 251.2`}
                className="transition-all"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-4xl">🛡️</div>
          </div>
        </div>
      </div>

      {/* Security Tools */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-6">Security Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityTools.map((tool) => (
            <div
              key={tool.id}
              onClick={() => setSelectedTool(tool)}
              className={`bg-white p-6 rounded-lg shadow-soft border-l-4 cursor-pointer transition-all hover:shadow-lg ${
                selectedTool?.id === tool.id ? "scale-105 shadow-lg" : ""
              } ${getColorClasses(tool.color).split(" ")[1]} border-${tool.color}-500`}
            >
              <div className="text-4xl mb-3">{tool.icon}</div>
              <h3 className="text-lg font-bold mb-2">{tool.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{tool.description}</p>
              <div className="flex justify-between items-center">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(tool.status)}`}>
                  {tool.status}
                </span>
                <button className={`text-white font-semibold py-2 px-4 rounded-lg transition-all bg-${tool.color}-600 hover:bg-${tool.color}-700`}>
                  Access →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security Checks */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-6">Security Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityChecks.map((check, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-soft">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-bold">{check.name}</h4>
                <span className="text-sm font-semibold text-green-600 bg-green-100 px-3 py-1 rounded-full">
                  {check.status}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    check.value >= 90 ? "bg-green-500" : check.value >= 70 ? "bg-amber-500" : "bg-red-500"
                  }`}
                  style={{ width: `${check.value}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">{check.value}% Secure</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Threats */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-6">Recent Threats</h2>
        <div className="bg-white rounded-lg shadow-soft overflow-hidden">
          {threats.map((threat, index) => (
            <div
              key={index}
              className={`p-6 border-b border-gray-200 flex justify-between items-center ${
                index === threats.length - 1 ? "border-b-0" : ""
              }`}
            >
              <div>
                <h4 className="font-bold text-gray-900 mb-1">{threat.threat}</h4>
                <p className="text-sm text-gray-600">{threat.time}</p>
              </div>
              <span className={`text-sm font-semibold px-4 py-2 rounded-full ${getThreatColor(threat.level)}`}>
                {threat.level} Risk
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Tool Details */}
      {selectedTool && (
        <div className="bg-white p-8 rounded-lg shadow-soft border-l-4 border-blue-600 animate-slide-in">
          <h2 className="text-2xl font-bold mb-3">
            {selectedTool.icon} {selectedTool.name}
          </h2>
          <p className="text-gray-600 mb-6">{selectedTool.description}</p>
          <button className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-all">
            Launch Tool →
          </button>
        </div>
      )}
    </div>
  );
}