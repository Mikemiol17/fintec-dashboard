import React, { useState } from "react";

export default function Tutorials() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTutorial, setSelectedTutorial] = useState(null);

  const categories = [
    {
      id: 1,
      title: "Getting Started",
      icon: "🚀",
      description: "Learn the basics of FinTec",
      color: "blue",
      tutorials: [
        {
          id: 1,
          title: "Creating Your First Account",
          duration: "5 min",
          description: "Step-by-step guide to set up your FinTec account",
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          content: `
            1. Click "Sign Up" on the homepage
            2. Enter your email address
            3. Create a strong password
            4. Verify your email
            5. Complete your profile
          `,
        },
        {
          id: 2,
          title: "Dashboard Overview",
          duration: "8 min",
          description: "Understand your financial dashboard",
          videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw",
          content: `
            1. Revenue & Expenses Overview
            2. Key Metrics Cards
            3. Employee Payroll Section
            4. Income Sources
            5. Recent Transactions
          `,
        },
        {
          id: 3,
          title: "Navigation Guide",
          duration: "6 min",
          description: "Navigate through all FinTec features",
          videoUrl: "https://www.youtube.com/embed/9bZkp7q19f0",
          content: `
            1. Main Menu Overview
            2. Tab Navigation
            3. Search & Filter
            4. Settings Access
            5. Profile Management
          `,
        },
      ],
    },
    {
      id: 2,
      title: "Financial Analysis",
      icon: "📊",
      description: "Master financial analytics",
      color: "green",
      tutorials: [
        {
          id: 1,
          title: "Reading Financial Reports",
          duration: "12 min",
          description: "Understand your financial statements",
          videoUrl: "https://www.youtube.com/embed/EyNQzp0TXqM",
          content: `
            1. Income Statement Analysis
            2. Expense Tracking
            3. Profit & Loss Understanding
            4. Cash Flow Reports
            5. Financial Ratios
          `,
        },
        {
          id: 2,
          title: "Budget Planning",
          duration: "15 min",
          description: "Create and manage budgets effectively",
          videoUrl: "https://www.youtube.com/embed/2lAQf3B8D5s",
          content: `
            1. Setting Budget Goals
            2. Allocating Departments
            3. Tracking Spending
            4. Adjusting Budgets
            5. Budget vs Actual Reporting
          `,
        },
        {
          id: 3,
          title: "Expense Categorization",
          duration: "10 min",
          description: "Organize expenses for better analysis",
          videoUrl: "https://www.youtube.com/embed/zpOULjyy-n8",
          content: `
            1. Creating Custom Categories
            2. Auto-Categorization
            3. Merging Categories
            4. Category Reports
            5. Expense Trends
          `,
        },
      ],
    },
    {
      id: 3,
      title: "Payroll Management",
      icon: "👥",
      description: "Manage employees and payroll",
      color: "purple",
      tutorials: [
        {
          id: 1,
          title: "Adding Employees",
          duration: "7 min",
          description: "Add and manage employee records",
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          content: `
            1. Employee Information Form
            2. Setting Salary & Benefits
            3. Department Assignment
            4. Tax Information
            5. Emergency Contacts
          `,
        },
        {
          id: 2,
          title: "Processing Payroll",
          duration: "14 min",
          description: "Process and distribute employee payments",
          videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw",
          content: `
            1. Payroll Cycle Setup
            2. Calculating Deductions
            3. Tax Withholding
            4. Payment Processing
            5. Generating Pay Stubs
          `,
        },
        {
          id: 3,
          title: "Tax Compliance",
          duration: "16 min",
          description: "Handle tax filings and compliance",
          videoUrl: "https://www.youtube.com/embed/9bZkp7q19f0",
          content: `
            1. Tax Forms Overview
            2. 1099 Filing
            3. W-2 Generation
            4. Tax Deductions
            5. Compliance Reporting
          `,
        },
      ],
    },
    {
      id: 4,
      title: "Predictions & Analytics",
      icon: "🔮",
      description: "Use AI for forecasting",
      color: "indigo",
      tutorials: [
        {
          id: 1,
          title: "Understanding Predictions",
          duration: "11 min",
          description: "Learn how AI makes financial forecasts",
          videoUrl: "https://www.youtube.com/embed/EyNQzp0TXqM",
          content: `
            1. Prediction Models Overview
            2. Conservative vs Optimistic
            3. Confidence Scores
            4. Historical Trends
            5. Accuracy Metrics
          `,
        },
        {
          id: 2,
          title: "Scenario Planning",
          duration: "13 min",
          description: "Create multiple financial scenarios",
          videoUrl: "https://www.youtube.com/embed/2lAQf3B8D5s",
          content: `
            1. Creating Scenarios
            2. Adjusting Variables
            3. Comparing Outcomes
            4. Risk Analysis
            5. Decision Making
          `,
        },
      ],
    },
    {
      id: 5,
      title: "Security & Compliance",
      icon: "🔒",
      description: "Secure your financial data",
      color: "red",
      tutorials: [
        {
          id: 1,
          title: "Account Security",
          duration: "9 min",
          description: "Protect your account from threats",
          videoUrl: "https://www.youtube.com/embed/zpOULjyy-n8",
          content: `
            1. Password Best Practices
            2. Two-Factor Authentication
            3. Session Management
            4. Device Verification
            5. Security Alerts
          `,
        },
        {
          id: 2,
          title: "Data Protection",
          duration: "10 min",
          description: "Understand data privacy and encryption",
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          content: `
            1. Encryption Technology
            2. Data Backup
            3. Privacy Policy
            4. Compliance Standards
            5. GDPR Compliance
          `,
        },
      ],
    },
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: "bg-blue-100 border-blue-500 hover:bg-blue-50",
      green: "bg-green-100 border-green-500 hover:bg-green-50",
      purple: "bg-purple-100 border-purple-500 hover:bg-purple-50",
      indigo: "bg-indigo-100 border-indigo-500 hover:bg-indigo-50",
      red: "bg-red-100 border-red-500 hover:bg-red-50",
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="animate-slide-in">
      <h1 className="text-4xl font-bold mb-2">📚 Learning Center</h1>
      <p className="text-gray-600 mb-8">
        Master FinTec with our comprehensive video tutorials
      </p>

      {!selectedTutorial ? (
        <>
          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {categories.map((category) => (
              <div
                key={category.id}
                onClick={() => setSelectedCategory(category)}
                className={`p-6 rounded-lg border-2 cursor-pointer transition-all transform hover:scale-105 ${getColorClasses(
                  category.color
                )}`}
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                <p className="text-sm opacity-75 mb-3">
                  {category.description}
                </p>
                <span className="text-xs font-semibold bg-white bg-opacity-50 px-3 py-1 rounded-full">
                  {category.tutorials.length} tutorials
                </span>
              </div>
            ))}
          </div>

          {/* Selected Category Tutorials */}
          {selectedCategory && (
            <div className="bg-white p-8 rounded-lg shadow-soft mb-8 animate-slide-in">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{selectedCategory.icon}</span>
                <div>
                  <h2 className="text-2xl font-bold">
                    {selectedCategory.title}
                  </h2>
                  <p className="text-gray-600">
                    {selectedCategory.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedCategory.tutorials.map((tutorial) => (
                  <div
                    key={tutorial.id}
                    onClick={() => setSelectedTutorial(tutorial)}
                    className="border border-gray-300 rounded-lg p-6 cursor-pointer hover:shadow-lg hover:border-blue-500 transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-bold text-lg flex-1">{tutorial.title}</h4>
                      <span className="text-xs font-semibold bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {tutorial.duration}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">
                      {tutorial.description}
                    </p>
                    <button className="text-blue-600 font-semibold hover:text-blue-800">
                      Watch Tutorial →
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setSelectedCategory(null)}
                className="mt-6 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              >
                ← Back to Categories
              </button>
            </div>
          )}
        </>
      ) : (
        /* Video Player View */
        <div className="bg-white rounded-lg shadow-soft overflow-hidden mb-8 animate-slide-in">
          <div className="aspect-video bg-black rounded-t-lg overflow-hidden">
            <iframe
              width="100%"
              height="100%"
              src={selectedTutorial.videoUrl}
              title={selectedTutorial.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">{selectedTutorial.title}</h2>
                <p className="text-gray-600">{selectedTutorial.description}</p>
              </div>
              <span className="text-sm font-semibold bg-blue-100 text-blue-800 px-4 py-2 rounded">
                ⏱️ {selectedTutorial.duration}
              </span>
            </div>

            {/* Tutorial Content */}
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4">📋 Tutorial Outline</h3>
              <div className="bg-gray-50 p-6 rounded-lg">
                <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono">
                  {selectedTutorial.content}
                </pre>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => setSelectedTutorial(null)}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-semibold"
              >
                ← Back to Tutorials
              </button>
              <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold">
                ✓ Mark as Complete
              </button>
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
                📥 Download Materials
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAQ Section */}
      <div className="bg-white p-8 rounded-lg shadow-soft">
        <h2 className="text-2xl font-bold mb-6">❓ Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How long does it take to complete all tutorials?",
              a: "Most users complete the Getting Started section in 1-2 hours. Advanced topics vary based on your pace.",
            },
            {
              q: "Can I download the tutorial videos?",
              a: "Yes! Click the 'Download Materials' button on any tutorial to save it for offline viewing.",
            },
            {
              q: "Do I need any prior financial knowledge?",
              a: "No! Our tutorials start from the basics and progressively advance. Everyone is welcome!",
            },
            {
              q: "Are there certificates for completing tutorials?",
              a: "Yes! Upon completing a learning path, you'll receive a certificate of completion.",
            },
          ].map((faq, idx) => (
            <div key={idx} className="border-b border-gray-200 pb-4">
              <h4 className="font-bold text-gray-900 mb-2">{faq.q}</h4>
              <p className="text-gray-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
