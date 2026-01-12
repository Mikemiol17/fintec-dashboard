import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function Predictions() {
  const [selectedModel, setSelectedModel] = useState('conservative');
  const [showPredictionForm, setShowPredictionForm] = useState(false);
  const [predictionInput, setPredictionInput] = useState({
    currentRevenue: '',
    growthRate: '',
    timePeriod: '6',
    expenses: '',
    marketConditions: 'stable'
  });

  const [forecastData, setForecastData] = useState([
    { month: 'Jul', conservative: 280, moderate: 320, optimistic: 380 },
    { month: 'Aug', conservative: 310, moderate: 360, optimistic: 420 },
    { month: 'Sep', conservative: 340, moderate: 400, optimistic: 480 },
    { month: 'Oct', conservative: 370, moderate: 440, optimistic: 520 },
    { month: 'Nov', conservative: 400, moderate: 480, optimistic: 580 },
    { month: 'Dec', conservative: 430, moderate: 520, optimistic: 640 },
  ]);

  const [expenseData, setExpenseData] = useState([
    { month: 'Jul', projected: 85 },
    { month: 'Aug', projected: 88 },
    { month: 'Sep', projected: 92 },
    { month: 'Oct', projected: 95 },
    { month: 'Nov', projected: 98 },
    { month: 'Dec', projected: 105 },
  ]);

  const stats = [
    { label: 'Predicted Q3 Revenue', value: '$1,020', change: '+8.5%', icon: '📈' },
    { label: 'Risk Level', value: 'Low', change: '-2.1%', icon: '⚠️' },
    { label: 'Confidence Score', value: '76%', change: '+1.8%', icon: '⚡' },
    { label: 'Growth Rate', value: '6.2%', change: '+0.9%', icon: '🎯' },
  ];

  const insights = [
    {
      title: 'Steady Project Growth',
      description: 'Based on current user adoption, expect 6-8% monthly growth in project revenue.',
      icon: '📈',
      type: 'positive'
    },
    {
      title: 'Hosting Costs Stable',
      description: 'Cloud hosting expenses remain consistent. Free tier usage within limits.',
      icon: '⚠️',
      type: 'warning'
    },
    {
      title: 'Semester Pattern Detected',
      description: 'Student usage shows 25% increase during midterm and final periods.',
      icon: '🎯',
      type: 'info'
    },
  ];

  const handleGeneratePrediction = () => {
    if (predictionInput.currentRevenue && predictionInput.growthRate) {
      const baseRevenue = parseFloat(predictionInput.currentRevenue);
      const growthRate = parseFloat(predictionInput.growthRate) / 100;
      const months = parseInt(predictionInput.timePeriod);
      
      // Generate new forecast data based on user input
      const monthNames = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const newForecast = monthNames.map((month, index) => {
        const conservativeGrowth = 1 + (growthRate * 0.8);
        const moderateGrowth = 1 + growthRate;
        const optimisticGrowth = 1 + (growthRate * 1.2);
        
        return {
          month,
          conservative: Math.round(baseRevenue * Math.pow(conservativeGrowth, index + 1)),
          moderate: Math.round(baseRevenue * Math.pow(moderateGrowth, index + 1)),
          optimistic: Math.round(baseRevenue * Math.pow(optimisticGrowth, index + 1))
        };
      });
      
      setForecastData(newForecast);
      
      // Update expense projections if provided
      if (predictionInput.expenses) {
        const baseExpense = parseFloat(predictionInput.expenses);
        const newExpenses = monthNames.map((month, index) => ({
          month,
          projected: Math.round(baseExpense * (1 + (index * 0.05)))
        }));
        setExpenseData(newExpenses);
      }
      
      setShowPredictionForm(false);
    }
  };

  return (
    <div className="animate-slide-in">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 rounded-xl mb-8">
        <h1 className="text-5xl font-bold mb-4">🔮 FinTec Predictions</h1>
        <p className="text-xl text-blue-100">
          AI-powered forecasts to help plan financial growth and expenses.
        </p>
        
        {/* Prediction Form Toggle */}
        <div className="mt-6">
          <button
            onClick={() => setShowPredictionForm(!showPredictionForm)}
            className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            {showPredictionForm ? '📊 View Predictions' : '🎯 Create Custom Prediction'}
          </button>
        </div>
      </div>

      {/* Prediction Input Form */}
      {showPredictionForm && (
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">🎯 Create Custom Prediction</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Monthly Revenue ($)</label>
              <input
                type="number"
                value={predictionInput.currentRevenue}
                onChange={(e) => setPredictionInput({ ...predictionInput, currentRevenue: e.target.value })}
                placeholder="1000"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Expected Growth Rate (%)</label>
              <input
                type="number"
                value={predictionInput.growthRate}
                onChange={(e) => setPredictionInput({ ...predictionInput, growthRate: e.target.value })}
                placeholder="5.5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time Period (months)</label>
              <select
                value={predictionInput.timePeriod}
                onChange={(e) => setPredictionInput({ ...predictionInput, timePeriod: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="3">3 months</option>
                <option value="6">6 months</option>
                <option value="12">12 months</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Expenses ($)</label>
              <input
                type="number"
                value={predictionInput.expenses}
                onChange={(e) => setPredictionInput({ ...predictionInput, expenses: e.target.value })}
                placeholder="500"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Market Conditions</label>
            <select
              value={predictionInput.marketConditions}
              onChange={(e) => setPredictionInput({ ...predictionInput, marketConditions: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="stable">Stable</option>
              <option value="growing">Growing</option>
              <option value="declining">Declining</option>
              <option value="volatile">Volatile</option>
            </select>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={handleGeneratePrediction}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              🚀 Generate Prediction
            </button>
            <button
              onClick={() => setShowPredictionForm(false)}
              className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-lg shadow-soft border-l-4 border-blue-600">
            <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold text-blue-600">
                {stat.icon} {stat.value}
              </h3>
              <span className={`font-bold text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Forecast Selection */}
      <div className="flex gap-4 mb-8 flex-wrap">
        {['conservative', 'moderate', 'optimistic'].map((model) => (
          <button
            key={model}
            onClick={() => setSelectedModel(model)}
            className={`px-6 py-3 rounded-lg font-medium capitalize transition-all ${
              selectedModel === model
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-600'
            }`}
          >
            {model} Scenario
          </button>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Forecast Bar Chart */}
        <div className="bg-white p-6 rounded-lg shadow-soft">
          <h3 className="text-xl font-bold mb-6">Revenue Forecast (6 Months)</h3>
          <div className="flex items-end gap-3 h-64">
            {forecastData.map((data, idx) => {
              const maxValue = 15000;
              const selectedValue = data[selectedModel];
              const height = (selectedValue / maxValue) * 200;

              return (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg transition-all hover:shadow-lg"
                    style={{ height: `${height}px` }}
                    title={`${data.month}: $${selectedValue.toLocaleString()}`}
                  />
                  <p className="text-sm text-gray-600 mt-2">{data.month}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-4 text-sm text-gray-600">
            Showing <strong>{selectedModel}</strong> scenario
          </div>
        </div>

        {/* Expense Projection */}
        <div className="bg-white p-6 rounded-lg shadow-soft">
          <h3 className="text-xl font-bold mb-6">Expense Projection</h3>
          <div className="flex items-end gap-3 h-64">
            {expenseData.map((data, idx) => {
              const maxValue = 6000;
              const height = (data.projected / maxValue) * 200;

              return (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-red-600 to-red-400 rounded-t-lg"
                    style={{ height: `${height}px` }}
                    title={`${data.month}: $${data.projected.toLocaleString()}`}
                  />
                  <p className="text-sm text-gray-600 mt-2">{data.month}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">💡 AI Insights</h2>
        <p className="text-gray-600 mb-6">Intelligent recommendations based on your data</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {insights.map((insight, idx) => {
            const colors = {
              positive: { bg: 'bg-green-50', border: 'border-l-4 border-green-500', text: 'text-green-700' },
              warning: { bg: 'bg-yellow-50', border: 'border-l-4 border-yellow-500', text: 'text-yellow-700' },
              info: { bg: 'bg-blue-50', border: 'border-l-4 border-blue-500', text: 'text-blue-700' },
            }[insight.type];

            return (
              <div key={idx} className={`p-6 rounded-lg ${colors.bg} ${colors.border}`}>
                <div className="flex gap-4">
                  <div className="text-2xl">{insight.icon}</div>
                  <div>
                    <h4 className={`font-bold ${colors.text} mb-2`}>{insight.title}</h4>
                    <p className={`text-sm ${colors.text}`}>{insight.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 rounded-lg">
        <h3 className="text-2xl font-bold mb-6">✅ Next Steps</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20 flex-shrink-0 mt-1">✓</span>
            <span>Review Q3 revenue forecast and adjust sales targets accordingly</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20 flex-shrink-0 mt-1">✓</span>
            <span>Optimize operating expenses to maintain profit margins</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20 flex-shrink-0 mt-1">✓</span>
            <span>Plan inventory for anticipated December peak season</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
