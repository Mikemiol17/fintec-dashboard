import React, { useState } from "react";

export default function FinTecModules() {
  const [selectedModule, setSelectedModule] = useState(null);

  const essentialModules = [
    {
      id: 1,
      name: "Student Budget Planning",
      icon: "📋",
      description: "Create and monitor student budgets by category",
      priority: "HIGH",
      features: [
        "Set category budgets",
        "Real-time spending tracking",
        "Budget vs actual comparison",
        "Alerts when over budget",
        "Monthly/semester budgets",
        "Simple forecasting",
      ],
      revenue: "Free for students",
      implementation: "Easy - 1-2 days",
      difficulty: "⭐⭐☆☆☆",
    },
    {
      id: 2,
      name: "Recurring Transactions",
      icon: "🔄",
      description: "Automate recurring student payments and income",
      priority: "HIGH",
      features: [
        "Set up recurring bills",
        "Recurring income tracking",
        "Auto-categorization",
        "Payment reminders",
        "Edit/skip transactions",
        "Subscription management",
      ],
      revenue: "Free for students",
      implementation: "Easy - 2-3 days",
      difficulty: "⭐⭐☆☆☆",
    },
    {
      id: 3,
      name: "Multi-Currency Support",
      icon: "💱",
      description: "Handle multiple currencies for international students",
      priority: "MEDIUM",
      features: [
        "Auto currency conversion",
        "Real-time exchange rates",
        "Multi-currency invoicing",
        "Currency conversion tracking",
        "International payments",
        "Historical rate data",
      ],
      revenue: "Student: $5/month",
      implementation: "Medium - 3-4 days",
      difficulty: "⭐⭐⭐☆☆",
    },
    {
      id: 4,
      name: "Student Reporting",
      icon: "📊",
      description: "Simple reports for student finances",
      priority: "HIGH",
      features: [
        "Monthly spending reports",
        "Category breakdown",
        "Basic trend analysis",
        "Export to PDF",
        "Semester summaries",
        "Simple charts",
      ],
      revenue: "Free for students",
      implementation: "Easy - 2-3 days",
      difficulty: "⭐⭐☆☆☆",
    },
    {
      id: 5,
      name: "Academic Project Tracker",
      icon: "🎯",
      description: "Track costs and time for university projects",
      priority: "MEDIUM",
      features: [
        "Project creation",
        "Cost allocation",
        "Time tracking",
        "Project budgets",
        "Grade tracking",
        "Team collaboration",
        "Project status",
      ],
      revenue: "Student: $3/month",
      implementation: "Medium - 3-4 days",
      difficulty: "⭐⭐⭐☆☆",
    },
    {
      id: 6,
      name: "Study Material Manager",
      icon: "📦",
      description: "Organize study resources and materials",
      priority: "LOW",
      features: [
        "Add study materials",
        "Category organization",
        "Resource tracking",
        "Study schedule",
        "Cost tracking",
        "Access logs",
        "Sharing features",
      ],
      revenue: "Student: $2/month",
      implementation: "Easy - 2-3 days",
      difficulty: "⭐⭐☆☆☆",
    },
    {
      id: 7,
      name: "Academic Goal Tracking",
      icon: "🎪",
      description: "Set and monitor academic and financial goals",
      priority: "MEDIUM",
      features: [
        "Create academic goals",
        "Progress tracking",
        "Grade calculators",
        "Goal milestones",
        "Achievement notifications",
        "Study recommendations",
        "Collaborative goals",
      ],
      revenue: "Free for students",
      implementation: "Easy - 2-3 days",
      difficulty: "⭐⭐☆☆☆",
    },
    {
      id: 8,
      name: "Student Mobile App",
      icon: "📱",
      description: "Simple iOS & Android app for students",
      priority: "LOW",
      features: [
        "Basic app functionality",
        "Offline mode",
        "Study reminders",
        "Simple expense tracking",
        "Quick login",
        "Grade notifications",
        "Study group features",
      ],
      revenue: "Student: $3/month extra",
      implementation: "Hard - 4-6 weeks",
      difficulty: "⭐⭐⭐⭐☆",
    },
    {
      id: 9,
      name: "Debt Management",
      icon: "💳",
      description: "Track and manage all debts",
      priority: "MEDIUM",
      features: [
        "Add debt accounts",
        "Interest calculation",
        "Payment scheduling",
        "Debt payoff strategies",
        "Payoff timeline calculator",
        "Interest savings tracking",
        "Debt consolidation insights",
      ],
      revenue: "Premium: $19/month",
      implementation: "Medium - 4-5 days",
      difficulty: "⭐⭐⭐☆☆",
    },
    {
      id: 10,
      name: "Collaboration Tools",
      icon: "👥",
      description: "Team access and permissions",
      priority: "MEDIUM",
      features: [
        "Multi-user access",
        "Role-based permissions",
        "Activity logs",
        "Audit trail",
        "Comments & notes",
        "Approval workflows",
        "Team dashboards",
      ],
      revenue: "Premium: $29/month",
      implementation: "Hard - 6-8 days",
      difficulty: "⭐⭐⭐⭐☆",
    },
    {
      id: 11,
      name: "Financial Health Score",
      icon: "❤️",
      description: "AI-powered financial wellness assessment",
      priority: "MEDIUM",
      features: [
        "Automatic score calculation",
        "Health metrics breakdown",
        "Recommendations",
        "Improvement suggestions",
        "Benchmarking",
        "Risk assessment",
        "Personalized insights",
      ],
      revenue: "Included in Professional+",
      implementation: "Hard - 7-10 days",
      difficulty: "⭐⭐⭐⭐☆",
    },
    {
      id: 12,
      name: "OCR Receipt Scanner",
      icon: "📸",
      description: "Scan receipts with automatic data extraction",
      priority: "MEDIUM",
      features: [
        "Photo receipt capture",
        "AI text extraction",
        "Auto-categorization",
        "Duplicate detection",
        "Receipt storage",
        "Tax relevance detection",
        "Batch scanning",
      ],
      revenue: "Premium: $15/month",
      implementation: "Hard - 5-7 days",
      difficulty: "⭐⭐⭐⭐☆",
    },
  ];

  const implementationPriority = [
    {
      phase: "Phase 1: Weeks 1-2",
      modules: ["Budget Planning", "Recurring Transactions", "Goal Tracking"],
      effort: "30 hours",
      impact: "HIGH",
    },
    {
      phase: "Phase 2: Weeks 3-4",
      modules: ["Advanced Reporting", "Multi-Currency Support"],
      effort: "35 hours",
      impact: "HIGH",
    },
    {
      phase: "Phase 3: Weeks 5-6",
      modules: ["Project Costing", "Debt Management", "Inventory Management"],
      effort: "40 hours",
      impact: "MEDIUM",
    },
    {
      phase: "Phase 4: Weeks 7-8",
      modules: ["OCR Receipt Scanner", "Financial Health Score", "Collaboration Tools"],
      effort: "45 hours",
      impact: "MEDIUM-HIGH",
    },
    {
      phase: "Phase 5: Weeks 9-12",
      modules: ["Mobile App (React Native)"],
      effort: "200+ hours",
      impact: "CRITICAL",
    },
  ];

  const revenuePotential = [
    {
      module: "Budget Planning",
      users: "10,000",
      tier: "Free",
      revenue: "$0",
      year2: "$0",
    },
    {
      module: "Recurring Transactions",
      users: "10,000",
      tier: "Free",
      revenue: "$0",
      year2: "$0",
    },
    {
      module: "Advanced Reporting",
      users: "2,000",
      tier: "Premium ($49)",
      revenue: "$117.6k",
      year2: "$400k+",
    },
    {
      module: "Multi-Currency",
      users: "1,500",
      tier: "Premium ($29)",
      revenue: "$52.2k",
      year2: "$250k+",
    },
    {
      module: "Project Costing",
      users: "1,000",
      tier: "Premium ($39)",
      revenue: "$46.8k",
      year2: "$200k+",
    },
    {
      module: "Inventory Management",
      users: "800",
      tier: "Premium ($49)",
      revenue: "$47.04k",
      year2: "$250k+",
    },
    {
      module: "Debt Management",
      users: "3,000",
      tier: "Premium ($19)",
      revenue: "$68.4k",
      year2: "$300k+",
    },
    {
      module: "OCR Scanner",
      users: "2,500",
      tier: "Premium ($15)",
      revenue: "$45k",
      year2: "$250k+",
    },
    {
      module: "Collaboration",
      users: "1,200",
      tier: "Premium ($29)",
      revenue: "$41.76k",
      year2: "$200k+",
    },
    {
      module: "Mobile App",
      users: "5,000",
      tier: "Premium+ ($9.99)",
      revenue: "$59.94k",
      year2: "$500k+",
    },
  ];

  return (
    <div className="animate-slide-in">
      <h1 className="text-4xl font-bold mb-2">📈 FinTec Module Suite</h1>
      <p className="text-gray-600 mb-8">
        Essential modules to create a complete financial management platform
      </p>

      {!selectedModule ? (
        <>
          {/* Modules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {essentialModules.map((module) => (
              <div
                key={module.id}
                onClick={() => setSelectedModule(module)}
                className={`p-6 rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition-all transform hover:scale-105 border-2 ${
                  module.priority === "HIGH"
                    ? "border-red-500 bg-red-50"
                    : "border-blue-500 bg-blue-50"
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="text-5xl">{module.icon}</div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    module.priority === "HIGH"
                      ? "bg-red-200 text-red-800"
                      : "bg-blue-200 text-blue-800"
                  }`}>
                    {module.priority}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{module.name}</h3>
                <p className="text-gray-700 text-sm mb-4">{module.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-blue-600 font-bold text-sm">{module.difficulty}</span>
                  <button className="text-blue-600 hover:underline">View →</button>
                </div>
              </div>
            ))}
          </div>

          {/* Implementation Timeline */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6">🚀 Implementation Roadmap</h2>
            <div className="space-y-6">
              {implementationPriority.map((phase, idx) => (
                <div key={idx} className="border-l-4 border-blue-600 pl-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold">{phase.phase}</h3>
                    <div className="flex gap-4 text-sm">
                      <span className="px-3 py-1 bg-blue-100 rounded-full">{phase.effort}</span>
                      <span className="px-3 py-1 bg-green-100 rounded-full font-semibold text-green-700">{phase.impact}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {phase.modules.map((mod, mIdx) => (
                      <span key={mIdx} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Projection */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6">💰 Revenue Potential by Module</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-blue-100">
                  <tr>
                    <th className="p-3 font-bold">Module</th>
                    <th className="p-3 font-bold">Tier</th>
                    <th className="p-3 font-bold">Est. Users</th>
                    <th className="p-3 font-bold">Year 1 Revenue</th>
                    <th className="p-3 font-bold">Year 2 Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {revenuePotential.map((item, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="p-3 font-semibold">{item.module}</td>
                      <td className="p-3 text-gray-700">{item.tier}</td>
                      <td className="p-3 text-gray-700">{item.users}</td>
                      <td className="p-3 text-green-600 font-bold">{item.revenue}</td>
                      <td className="p-3 text-green-700 font-bold">{item.year2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 p-4 bg-green-50 rounded-lg border-2 border-green-200">
              <p className="font-bold text-green-800">
                💡 Total Year 1 Revenue: $541k (+ $673k from core subscriptions) = $1.2M+ 📈
              </p>
            </div>
          </div>

          {/* Feature Comparison */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">📊 By the Numbers</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <p className="text-3xl font-bold text-blue-600">12</p>
                <p className="text-gray-700">Total Modules</p>
              </div>
              <div className="text-center p-6 bg-green-50 rounded-lg">
                <p className="text-3xl font-bold text-green-600">8</p>
                <p className="text-gray-700">Premium Modules</p>
              </div>
              <div className="text-center p-6 bg-purple-50 rounded-lg">
                <p className="text-3xl font-bold text-purple-600">12 Weeks</p>
                <p className="text-gray-700">To Full Launch</p>
              </div>
              <div className="text-center p-6 bg-orange-50 rounded-lg">
                <p className="text-3xl font-bold text-orange-600">$1.2M+</p>
                <p className="text-gray-700">Year 1 Revenue</p>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Module Details */
        <div className="bg-white p-8 rounded-lg shadow-lg mb-8 animate-slide-in">
          <button
            onClick={() => setSelectedModule(null)}
            className="mb-6 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            ← Back
          </button>

          <div className="flex items-start gap-6 mb-8">
            <div className="text-6xl">{selectedModule.icon}</div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2">{selectedModule.name}</h2>
              <p className="text-gray-600 mb-4">{selectedModule.description}</p>
              <div className="flex flex-wrap gap-3">
                <span className={`px-4 py-2 rounded-full font-semibold ${
                  selectedModule.priority === "HIGH"
                    ? "bg-red-100 text-red-800"
                    : "bg-blue-100 text-blue-800"
                }`}>
                  Priority: {selectedModule.priority}
                </span>
                <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-semibold">
                  Difficulty: {selectedModule.difficulty}
                </span>
                <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full font-semibold">
                  {selectedModule.revenue}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">✨ Key Features</h3>
            <ul className="space-y-3">
              {selectedModule.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
              <h3 className="text-lg font-bold mb-3">⏱️ Implementation</h3>
              <p className="text-gray-700 mb-2">{selectedModule.implementation}</p>
              <p className="text-sm text-gray-600">Difficulty: {selectedModule.difficulty}</p>
            </div>

            <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
              <h3 className="text-lg font-bold mb-3">💰 Revenue Potential</h3>
              <p className="text-gray-700 text-lg font-bold">{selectedModule.revenue}</p>
              <p className="text-sm text-gray-600 mt-2">Included in Professional and Enterprise plans</p>
            </div>
          </div>

          <div className="flex gap-4 flex-wrap">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
              🚀 Start Building This
            </button>
            <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold">
              📚 View Code Examples
            </button>
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold">
              💡 Ask for Help
            </button>
          </div>
        </div>
      )}
    </div>
  );
}