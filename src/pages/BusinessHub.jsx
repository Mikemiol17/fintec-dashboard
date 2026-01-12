import React, { useState } from "react";

export default function BusinessHub() {
  const [selectedTool, setSelectedTool] = useState(null);
  const [connectedIntegrations, setConnectedIntegrations] = useState([
    "Stripe",
    "Discord",
    "Google Drive",
  ]);

  const businessTools = [
    {
      id: 1,
      name: "Student Invoice Manager",
      icon: "📄",
      description: "Create and manage project-related invoices",
      category: "Finance",
      status: "Active",
      features: [
        "Create simple invoices",
        "Send via email",
        "Track payment status",
        "Basic templates",
        "Student discounts",
      ],
      color: "blue",
    },
    {
      id: 2,
      name: "Project Expense Tracker",
      icon: "💳",
      description: "Track university project expenses",
      category: "Finance",
      status: "Active",
      features: [
        "Receipt scanning",
        "Basic categorization",
        "Project reports",
        "Budget tracking",
        "Reimbursement requests",
      ],
      color: "green",
    },
    {
      id: 3,
      name: "Study Time Tracker",
      icon: "⏰",
      description: "Track study and project time",
      category: "Academic",
      status: "Active",
      features: [
        "Study session tracking",
        "Project time logging",
        "Focus time analysis",
        "Break reminders",
        "Productivity reports",
      ],
      color: "purple",
    },
    {
      id: 4,
      name: "Academic Project Manager",
      icon: "📋",
      description: "Organize university assignments and projects",
      category: "Academic",
      status: "Active",
      features: [
        "Assignment tracking",
        "Team collaboration",
        "Progress tracking",
        "Deadline management",
        "Grade tracking",
      ],
      color: "orange",
    },
    {
      id: 5,
      name: "Study Document Manager",
      icon: "📁",
      description: "Store and organize academic documents",
      category: "Academic",
      status: "Active",
      features: [
        "Cloud storage",
        "Version control",
        "Access permissions",
        "Search functionality",
        "Backup & recovery",
      ],
      color: "red",
    },
    {
      id: 6,
      name: "Student Contact Manager",
      icon: "👤",
      description: "Manage academic and project contacts",
      category: "Academic",
      status: "Active",
      features: [
        "Contact management",
        "Study group coordination",
        "Professor contacts",
        "Project team members",
        "Email integration",
      ],
      color: "pink",
    },
  ];

  const integrations = [
    {
      name: "Stripe",
      icon: "💳",
      description: "Payment processing",
      status: "Connected",
      lastSync: "2024-12-28 10:30 AM",
    },
    {
      name: "Discord",
      icon: "💬",
      description: "Study group communication",
      status: "Connected",
      lastSync: "2024-12-28 2:15 PM",
    },
    {
      name: "Google Drive",
      icon: "☁️",
      description: "Cloud storage",
      status: "Connected",
      lastSync: "2024-12-27 8:45 PM",
    },
    {
      name: "Canvas",
      icon: "📊",
      description: "Learning management system",
      status: "Not Connected",
      lastSync: "Never",
    },
    {
      name: "GitHub",
      icon: "🎯",
      description: "Code repository",
      status: "Not Connected",
      lastSync: "Never",
    },
    {
      name: "Notion",
      icon: "🔗",
      description: "Note-taking & organization",
      status: "Not Connected",
      lastSync: "Never",
    },
  ];

  const metrics = [
    {
      label: "Active Projects",
      value: "12",
      icon: "📋",
      trend: "+3",
      color: "blue",
    },
    {
      label: "Team Members",
      value: "6",
      icon: "👥",
      trend: "Stable",
      color: "green",
    },
    {
      label: "Integrations",
      value: "3",
      icon: "🔗",
      trend: "+1",
      color: "purple",
    },
    {
      label: "Documents",
      value: "248",
      icon: "📁",
      trend: "+45",
      color: "orange",
    },
  ];

  const recentActivities = [
    {
      action: "Invoice #INV-2024-001 sent",
      user: "Sarah Johnson",
      time: "2 hours ago",
      type: "invoice",
    },
    {
      action: "Stripe integration synced",
      user: "System",
      time: "30 minutes ago",
      type: "sync",
    },
    {
      action: "Project 'Website Redesign' created",
      user: "Mike Chen",
      time: "4 hours ago",
      type: "project",
    },
    {
      action: "Expense report submitted",
      user: "Emma Wilson",
      time: "1 day ago",
      type: "expense",
    },
    {
      action: "New team member added",
      user: "Admin",
      time: "2 days ago",
      type: "team",
    },
  ];

  const toggleIntegration = (integrationName) => {
    if (connectedIntegrations.includes(integrationName)) {
      setConnectedIntegrations(
        connectedIntegrations.filter((name) => name !== integrationName)
      );
    } else {
      setConnectedIntegrations([...connectedIntegrations, integrationName]);
    }
  };

  const getColorClasses = (color) => {
    const colors = {
      blue: "bg-blue-100 border-blue-500 text-blue-700",
      green: "bg-green-100 border-green-500 text-green-700",
      purple: "bg-purple-100 border-purple-500 text-purple-700",
      orange: "bg-orange-100 border-orange-500 text-orange-700",
      red: "bg-red-100 border-red-500 text-red-700",
      pink: "bg-pink-100 border-pink-500 text-pink-700",
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="animate-slide-in">
      <h1 className="text-4xl font-bold mb-2">🏢 Business Hub</h1>
      <p className="text-gray-600 mb-8">Manage all your business operations in one place</p>

      {!selectedTool ? (
        <>
          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metrics.map((metric, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-lg shadow-soft border-l-4 border-blue-600"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-3xl">{metric.icon}</span>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      metric.trend.includes("+")
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {metric.trend}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-1">{metric.label}</p>
                <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
              </div>
            ))}
          </div>

          {/* Business Tools */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">🛠️ Business Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessTools.map((tool) => (
                <div
                  key={tool.id}
                  onClick={() => setSelectedTool(tool)}
                  className={`p-6 rounded-lg border-2 cursor-pointer transition-all transform hover:scale-105 ${getColorClasses(
                    tool.color
                  )}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-4xl">{tool.icon}</div>
                    <span className="text-xs font-semibold bg-white bg-opacity-50 px-2 py-1 rounded">
                      {tool.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{tool.name}</h3>
                  <p className="text-sm opacity-75 mb-4">{tool.description}</p>
                  <button className="text-sm font-semibold hover:underline">
                    Learn More →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Integrations */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">🔗 Integrations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((integration, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-lg shadow-soft border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{integration.icon}</span>
                      <div>
                        <h4 className="font-bold">{integration.name}</h4>
                        <p className="text-xs text-gray-600">
                          {integration.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs text-gray-600">
                      Last sync: {integration.lastSync}
                    </p>
                  </div>

                  <button
                    onClick={() => toggleIntegration(integration.name)}
                    className={`w-full py-2 rounded-lg font-semibold transition-all ${
                      connectedIntegrations.includes(integration.name)
                        ? "bg-red-600 text-white hover:bg-red-700"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    {connectedIntegrations.includes(integration.name)
                      ? "✓ Disconnect"
                      : "+ Connect"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white p-8 rounded-lg shadow-soft">
            <h2 className="text-2xl font-bold mb-6">📋 Recent Activities</h2>
            <div className="space-y-4">
              {recentActivities.map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-4 border-b border-gray-200"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      {activity.type === "invoice" && "📄"}
                      {activity.type === "sync" && "🔄"}
                      {activity.type === "project" && "📋"}
                      {activity.type === "expense" && "💳"}
                      {activity.type === "team" && "👥"}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {activity.action}
                      </p>
                      <p className="text-sm text-gray-600">by {activity.user}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* Tool Details View */
        <div className="bg-white p-8 rounded-lg shadow-soft mb-8 animate-slide-in">
          <button
            onClick={() => setSelectedTool(null)}
            className="mb-6 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            ← Back to Tools
          </button>

          <div className="flex items-start gap-6 mb-8">
            <div className="text-6xl">{selectedTool.icon}</div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2">{selectedTool.name}</h2>
              <p className="text-gray-600 mb-4">{selectedTool.description}</p>
              <div className="flex gap-4">
                <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                  {selectedTool.category}
                </span>
                <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                  {selectedTool.status}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">✨ Key Features</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedTool.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
              🚀 Launch Tool
            </button>
            <button className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-semibold">
              📚 View Documentation
            </button>
            <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold">
              💬 Contact Support
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
