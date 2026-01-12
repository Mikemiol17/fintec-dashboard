import React, { useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import { Card } from '../components/Card';
import { StatsSummary } from '../components/Stats';

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('month');
  const [showInputForm, setShowInputForm] = useState(false);
  const [newExpense, setNewExpense] = useState({ category: '', amount: '', description: '' });
  const [newIncome, setNewIncome] = useState({ source: '', amount: '', description: '' });
  const [dashboardData, setDashboardData] = useState({
    totalRevenue: 0,
    totalExpenses: 0,
    activeUsers: 0,
    revenueChange: 0,
    expenseChange: 0,
    profitMargin: 0
  });

  const [expenseBreakdown, setExpenseBreakdown] = useState([
    { name: 'Hosting', value: 45, color: '#0ea5e9' },
    { name: 'Marketing', value: 20, color: '#10b981' },
    { name: 'Development', value: 25, color: '#f59e0b' },
    { name: 'Other', value: 10, color: '#ef4444' },
  ]);

  const [categoryData, setCategoryData] = useState([
    { category: 'Hosting', amount: 520 },
    { category: 'Marketing', amount: 280 },
    { category: 'Development', amount: 390 },
    { category: 'Tools', amount: 210 },
    { category: 'Other', amount: 130 },
  ]);

  const [monthlyComparison, setMonthlyComparison] = useState([
    { month: 'Jan', income: 280, expenses: 85, profit: 195 },
    { month: 'Feb', income: 320, expenses: 92, profit: 228 },
    { month: 'Mar', income: 410, expenses: 88, profit: 322 },
    { month: 'Apr', income: 480, expenses: 95, profit: 385 },
    { month: 'May', income: 520, expenses: 102, profit: 418 },
    { month: 'Jun', income: 610, expenses: 110, profit: 500 },
  ]);

  const stats = [
    { label: 'Total Spending', value: '$1,530', change: '5.2%', trend: '↑', icon: '📊', changeColor: '#ef4444' },
    { label: 'Avg Transaction', value: '$28', change: '2.1%', trend: '↓', icon: '📈', changeColor: '#10b981' },
    { label: 'Top Category', value: 'Hosting', change: '45%', trend: '→', icon: '🎯', changeColor: '#6b7280' },
    { label: 'Budget Used', value: '71%', change: '3.8%', trend: '↑', icon: '📉', changeColor: '#f59e0b' },
  ];

  const handleAddExpense = () => {
    console.log('🚀 handleAddExpense called');
    console.log('Form data:', newExpense);
    
    // Check if form is filled
    if (!newExpense.category || !newExpense.amount) {
      console.log('❌ Validation failed - missing data');
      alert('Please fill in both category and amount!');
      return;
    }
    
    console.log('✅ Validation passed');
    
    // Trim whitespace from category
    const trimmedCategory = newExpense.category.trim();
    const amount = parseFloat(newExpense.amount);
    console.log('Parsed amount:', amount);
    
    if (isNaN(amount)) {
      console.log('❌ Invalid amount');
      alert('Please enter a valid number for amount!');
      return;
    }
    
    console.log('✅ Amount is valid:', amount);
    alert('Processing expense...');
    
    // Update category data
    console.log('📊 Updating category data...');
    setCategoryData(prev => {
      const existing = prev.find(item => item.category === trimmedCategory);
      if (existing) {
        return prev.map(item => 
          item.category === trimmedCategory 
            ? { ...item, amount: item.amount + amount }
            : item
        );
      } else {
        return [...prev, { category: trimmedCategory, amount }];
      }
    });
    
    // Update expense breakdown
    console.log('📊 Updating expense breakdown...');
    setExpenseBreakdown(prev => {
      const existing = prev.find(item => item.name === trimmedCategory);
      if (existing) {
        return prev.map(item => 
          item.name === trimmedCategory 
            ? { ...item, value: item.value + 10 } // Increase by 10% for visibility
            : item
        );
      } else {
        return [...prev, { name: trimmedCategory, value: 10, color: '#8b5cf6' }];
      }
    });
    
    // Update dashboard data
    console.log('📊 Updating dashboard data...');
    const newDashboardData = {
      totalRevenue: dashboardData.totalRevenue,
      totalExpenses: dashboardData.totalExpenses + amount,
      activeUsers: dashboardData.activeUsers,
      revenueChange: dashboardData.revenueChange,
      expenseChange: dashboardData.expenseChange,
      profitMargin: dashboardData.profitMargin
    };
    
    console.log('New dashboard data after expense:', newDashboardData);
    setDashboardData(newDashboardData);
    setNewExpense({ category: '', amount: '', description: '' });
    
    // Emit event for Dashboard
    console.log('📡 Dispatching dashboardDataUpdate event with:', newDashboardData);
    const event = new CustomEvent('dashboardDataUpdate', { detail: newDashboardData });
    window.dispatchEvent(event);
    console.log('✅ Event dispatched successfully');
    
    alert('Expense added successfully!');
    console.log('🎉 handleAddExpense completed');
  };

  const handleAddIncome = () => {
    console.log('Add Income clicked!');
    console.log('Form data:', newIncome);
    
    // Check if form is filled
    if (!newIncome.source || !newIncome.amount) {
      console.log('Validation failed - missing data');
      alert('Please fill in both source and amount!');
      return;
    }
    
    const amount = parseFloat(newIncome.amount);
    console.log('Parsed amount:', amount);
    
    if (isNaN(amount)) {
      console.log('Invalid amount');
      alert('Please enter a valid number for amount!');
      return;
    }
    
    alert('Processing income...');
    
    // Update monthly comparison (add to current month)
    setMonthlyComparison(prev => {
      const currentMonth = new Date().toLocaleString('default', { month: 'short' });
      return prev.map(item => 
        item.month === currentMonth 
          ? { ...item, income: item.income + amount, profit: item.profit + amount }
          : item
      );
    });
    
    // Update dashboard data
    const newDashboardData = {
      totalRevenue: dashboardData.totalRevenue + amount,
      totalExpenses: dashboardData.totalExpenses,
      activeUsers: dashboardData.activeUsers,
      revenueChange: dashboardData.revenueChange,
      expenseChange: dashboardData.expenseChange,
      profitMargin: dashboardData.profitMargin
    };
    
    console.log('New dashboard data after income:', newDashboardData);
    setDashboardData(newDashboardData);
    setNewIncome({ source: '', amount: '', description: '' });
    
    // Emit event for Dashboard
    console.log('Dispatching dashboardDataUpdate event with:', newDashboardData);
    const event = new CustomEvent('dashboardDataUpdate', { detail: newDashboardData });
    window.dispatchEvent(event);
    console.log('Event dispatched successfully');
    
    alert('Income added successfully!');
  };

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(135deg, #3b82f6, #1e40af)', color: 'white', padding: '4rem 0' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', transition: 'all 0.6s ease' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>FinTec Analytics Dashboard</h1>
          <p style={{ fontSize: '1.25rem', color: '#e0e7ff' }}>
            Smart insights into financial patterns and growth trends.
          </p>
          
          {/* Input Form Toggle */}
          <div style={{ marginTop: '2rem' }}>
            <button
              onClick={() => setShowInputForm(!showInputForm)}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: 'white',
                color: '#3b82f6',
                border: 'none',
                borderRadius: '0.5rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {showInputForm ? '📊 View Analytics' : '➕ Add Transaction'}
            </button>
          </div>
        </div>
      </section>

      {/* Input Forms */}
      {showInputForm && (
        <section style={{ maxWidth: '80rem', margin: '0 auto', padding: '2rem 1rem' }}>
          {/* Debug Info */}
          <div style={{ backgroundColor: '#fef3c7', padding: '1rem', borderRadius: '0.5rem', marginBottom: '2rem', border: '1px solid #f59e0b' }}>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#92400e' }}>🐛 Debug Info</h4>
            <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>Category Data: {JSON.stringify(categoryData)}</p>
            <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>Expense Breakdown: {JSON.stringify(expenseBreakdown)}</p>
            <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>Monthly Comparison: {JSON.stringify(monthlyComparison)}</p>
            <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>Dashboard Data: {JSON.stringify(dashboardData)}</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {/* Add Expense Form */}
            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '0.75rem', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#111827', marginBottom: '1.5rem' }}>💸 Add Expense</h3>
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>Category</label>
                <input
                  type="text"
                  value={newExpense.category}
                  onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
                  placeholder="e.g., Marketing, Development"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem'
                  }}
                />
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>Amount ($)</label>
                <input
                  type="number"
                  value={newExpense.amount}
                  onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                  placeholder="0.00"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem'
                  }}
                />
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>Description (Optional)</label>
                <textarea
                  value={newExpense.description}
                  onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                  placeholder="Enter expense details..."
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem',
                    resize: 'vertical'
                  }}
                />
              </div>
              
              <button
                onClick={() => {
                  alert('Button clicked!');
                  handleAddExpense();
                }}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.375rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                Add Expense
              </button>
            </div>

            {/* Add Income Form */}
            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '0.75rem', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#111827', marginBottom: '1.5rem' }}>💰 Add Income</h3>
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>Income Source</label>
                <input
                  type="text"
                  value={newIncome.source}
                  onChange={(e) => setNewIncome({ ...newIncome, source: e.target.value })}
                  placeholder="e.g., Sales, Services, Investment"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem'
                  }}
                />
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>Amount ($)</label>
                <input
                  type="number"
                  value={newIncome.amount}
                  onChange={(e) => setNewIncome({ ...newIncome, amount: e.target.value })}
                  placeholder="0.00"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem'
                  }}
                />
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>Description (Optional)</label>
                <textarea
                  value={newIncome.description}
                  onChange={(e) => setNewIncome({ ...newIncome, description: e.target.value })}
                  placeholder="Enter income details..."
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem',
                    resize: 'vertical'
                  }}
                />
              </div>
              
              <button
                onClick={() => {
                  alert('Income button clicked!');
                  handleAddIncome();
                }}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.375rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                Add Income
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Time Range Filter */}
      <section style={{ maxWidth: '80rem', margin: '0 auto', padding: '2rem 1rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {['week', 'month', 'quarter', 'year'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              style={{
                padding: '0.5rem 1.5rem',
                borderRadius: '0.5rem',
                fontWeight: 500,
                textTransform: 'capitalize',
                transition: 'all 0.2s ease',
                border: timeRange === range ? 'none' : '1px solid #d1d5db',
                backgroundColor: timeRange === range ? '#3b82f6' : 'white',
                color: timeRange === range ? 'white' : '#374151',
                cursor: 'pointer'
              }}
            >
              {range}
            </button>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section style={{ maxWidth: '80rem', margin: '0 auto', padding: '3rem 1rem' }}>
        <StatsSummary stats={stats} />
      </section>

      {/* Charts Section */}
      <section style={{ maxWidth: '80rem', margin: '0 auto', padding: '2rem 1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
          {/* Expense Breakdown */}
          <Card>
            <div style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#111827', marginBottom: '1.5rem' }}>Expense Breakdown</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={expenseBreakdown}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {expenseBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }} labelStyle={{ color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {expenseBreakdown.map((item) => (
                  <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: item.color }}></div>
                    <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{item.name}</span>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#111827', marginLeft: 'auto' }}>{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Category Spending */}
          <Card>
            <div style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#111827', marginBottom: '1rem' }}>Spending by Category</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="category" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }} labelStyle={{ color: '#fff' }} />
                  <Bar dataKey="amount" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Monthly Trends */}
        <Card>
          <div style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#111827', marginBottom: '1rem' }}>Monthly Performance</h3>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={monthlyComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }} labelStyle={{ color: '#fff' }} />
                <Legend />
                <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 5 }} />
                <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444', r: 5 }} />
                <Line type="monotone" dataKey="profit" stroke="#0ea5e9" strokeWidth={3} dot={{ fill: '#0ea5e9', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </section>

      <div style={{ animation: "slideIn 0.3s ease" }}>
        <h1 style={{ marginBottom: "2rem" }}>💼 Financial Dashboard</h1>

        {/* Stats Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
          marginBottom: "2rem",
        }}>
          <div style={{
            background: "white",
            padding: "1.5rem",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          }}>
            <p style={{ color: "#6b7280", fontSize: "0.875rem", marginBottom: "0.5rem" }}>Total Revenue</p>
            <h3 style={{ color: "#3b82f6", marginBottom: "0.5rem", margin: "0.5rem 0 0 0" }}>$45,231.89</h3>
            <p style={{ color: "#10b981", fontSize: "0.875rem" }}>📈 +12.5% from last month</p>
          </div>

          <div style={{
            background: "white",
            padding: "1.5rem",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          }}>
            <p style={{ color: "#6b7280", fontSize: "0.875rem", marginBottom: "0.5rem" }}>Total Expenses</p>
            <h3 style={{ color: "#ef4444", marginBottom: "0.5rem", margin: "0.5rem 0 0 0" }}>$12,456.50</h3>
            <p style={{ color: "#ef4444", fontSize: "0.875rem" }}>📉 -5.2% from last month</p>
          </div>

          <div style={{
            background: "white",
            padding: "1.5rem",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          }}>
            <p style={{ color: "#6b7280", fontSize: "0.875rem", marginBottom: "0.5rem" }}>Net Profit</p>
            <h3 style={{ color: "#10b981", marginBottom: "0.5rem", margin: "0.5rem 0 0 0" }}>$32,775.39</h3>
            <p style={{ color: "#10b981", fontSize: "0.875rem" }}>📊 Profit Margin: 72.5%</p>
          </div>

          <div style={{
            background: "white",
            padding: "1.5rem",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          }}>
            <p style={{ color: "#6b7280", fontSize: "0.875rem", marginBottom: "0.5rem" }}>Active Clients</p>
            <h3 style={{ color: "#8b5cf6", marginBottom: "0.5rem", margin: "0.5rem 0 0 0" }}>1,234</h3>
            <p style={{ color: "#8b5cf6", fontSize: "0.875rem" }}>👥 +45 new clients</p>
          </div>
        </div>

        {/* Simple Bar Chart Visualization */}
        <div style={{
          background: "white",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          marginBottom: "2rem",
        }}>
          <h3 style={{ marginBottom: "1.5rem" }}>Revenue vs Expenses (Monthly)</h3>
          <div style={{ display: "flex", alignItems: "flex-end", gap: "2rem", height: "300px" }}>
            {[
              { month: "Jan", revenue: 4000, expenses: 2400 },
              { month: "Feb", revenue: 3000, expenses: 1398 },
              { month: "Mar", revenue: 2000, expenses: 9800 },
              { month: "Apr", revenue: 2780, expenses: 3908 },
              { month: "May", revenue: 1890, expenses: 4800 },
            ].map((data, idx) => (
              <div key={idx} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                <div style={{ display: "flex", gap: "0.5rem", height: "200px", alignItems: "flex-end" }}>
                  <div style={{
                    width: "20px",
                    height: `${(data.revenue / 5000) * 200}px`,
                    background: "#3b82f6",
                    borderRadius: "4px 4px 0 0",
                  }} title={`Revenue: $${data.revenue}`} />
                  <div style={{
                    width: "20px",
                    height: `${(data.expenses / 5000) * 200}px`,
                    background: "#ef4444",
                    borderRadius: "4px 4px 0 0",
                  }} title={`Expenses: $${data.expenses}`} />
                </div>
                <p style={{ fontSize: "0.875rem", color: "#6b7280", margin: 0 }}>{data.month}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "1rem", display: "flex", gap: "2rem", fontSize: "0.875rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <div style={{ width: "12px", height: "12px", background: "#3b82f6" }} />
              <span>Revenue</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <div style={{ width: "12px", height: "12px", background: "#ef4444" }} />
              <span>Expenses</span>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div style={{
          background: "white",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          overflow: "hidden",
        }}>
          <div style={{ padding: "1.5rem", borderBottom: "1px solid #e5e7eb" }}>
            <h3 style={{ margin: 0 }}>Recent Transactions</h3>
          </div>
          {[
            { id: 1, desc: "Client Payment - ABC Corp", amount: "+$5,000", date: "Today", type: "income" },
            { id: 2, desc: "Salary Payments", amount: "-$8,500", date: "Yesterday", type: "expense" },
            { id: 3, desc: "Office Supplies", amount: "-$450", date: "2 days ago", type: "expense" },
            { id: 4, desc: "Project Milestone Payment", amount: "+$3,200", date: "3 days ago", type: "income" },
          ].map((tx) => (
            <div key={tx.id} style={{
              padding: "1.5rem",
              borderBottom: "1px solid #e5e7eb",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}>
              <div>
                <p style={{ margin: 0, fontWeight: "500" }}>{tx.desc}</p>
                <p style={{ margin: "0.25rem 0 0 0", color: "#6b7280", fontSize: "0.875rem" }}>{tx.date}</p>
              </div>
              <span style={{ color: tx.type === "income" ? "#10b981" : "#ef4444", fontWeight: "bold", fontSize: "1.125rem" }}>
                {tx.amount}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ animation: "slideIn 0.3s ease" }}>
        <h1 style={{ marginBottom: "2rem" }}>📊 Analytics</h1>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
          marginBottom: "2rem",
        }}>
          <div style={{
            background: "white",
            padding: "1.5rem",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          }}>
            <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>Total Transactions</p>
            <h3 style={{ color: "#3b82f6", marginTop: "0.5rem" }}>2,543</h3>
            <p style={{ color: "#10b981", fontSize: "0.875rem", marginTop: "0.5rem" }}>📈 +18% increase</p>
          </div>

          <div style={{
            background: "white",
            padding: "1.5rem",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          }}>
            <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>Avg Transaction</p>
            <h3 style={{ color: "#10b981", marginTop: "0.5rem" }}>$1,234.56</h3>
            <p style={{ color: "#10b981", fontSize: "0.875rem", marginTop: "0.5rem" }}>💰 Most common: $500-1000</p>
          </div>

          <div style={{
            background: "white",
            padding: "1.5rem",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          }}>
            <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>Top Category</p>
            <h3 style={{ color: "#f59e0b", marginTop: "0.5rem" }}>Salaries</h3>
            <p style={{ color: "#f59e0b", fontSize: "0.875rem", marginTop: "0.5rem" }}>45% of total expenses</p>
          </div>
        </div>

        {/* Pie Chart Visualization */}
        <div style={{
          background: "white",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          marginBottom: "2rem",
        }}>
          <h3 style={{ marginBottom: "1.5rem" }}>Expense Distribution</h3>
          <div style={{ display: "flex", alignItems: "center", gap: "3rem" }}>
            <div style={{ position: "relative", width: "200px", height: "200px" }}>
              <svg viewBox="0 0 200 200" style={{ width: "100%", height: "100%" }}>
                <circle cx="100" cy="100" r="80" fill="none" stroke="#3b82f6" strokeWidth="40" strokeDasharray="226 1017" />
                <circle cx="100" cy="100" r="80" fill="none" stroke="#ef4444" strokeWidth="40" strokeDasharray="169 1017" strokeDashoffset="-226" />
                <circle cx="100" cy="100" r="80" fill="none" stroke="#10b981" strokeWidth="40" strokeDasharray="102 1017" strokeDashoffset="-395" />
                <circle cx="100" cy="100" r="80" fill="none" stroke="#f59e0b" strokeWidth="40" strokeDasharray="80 1017" strokeDashoffset="-497" />
                <circle cx="100" cy="100" r="80" fill="none" stroke="#8b5cf6" strokeWidth="40" strokeDasharray="40 1017" strokeDashoffset="-577" />
              </svg>
            </div>
            <div style={{ fontSize: "0.875rem" }}>
              <div style={{ marginBottom: "1rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <div style={{ width: "12px", height: "12px", background: "#3b82f6" }} />
                  <span>Salaries: 45%</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <div style={{ width: "12px", height: "12px", background: "#ef4444" }} />
                  <span>Operations: 25%</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <div style={{ width: "12px", height: "12px", background: "#10b981" }} />
                  <span>Marketing: 15%</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <div style={{ width: "12px", height: "12px", background: "#f59e0b" }} />
                  <span>IT: 10%</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <div style={{ width: "12px", height: "12px", background: "#8b5cf6" }} />
                  <span>Other: 5%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Department Budget */}
        <div style={{
          background: "white",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        }}>
          <h3 style={{ marginBottom: "1.5rem" }}>Department Budget Analysis</h3>
          {[
            { dept: "Sales", budget: 50000, spent: 45000 },
            { dept: "Marketing", budget: 30000, spent: 28000 },
            { dept: "IT", budget: 40000, spent: 38000 },
            { dept: "HR", budget: 25000, spent: 22000 },
          ].map((item, idx) => (
            <div key={idx} style={{ marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                <span style={{ fontWeight: "500" }}>{item.dept}</span>
                <span style={{ color: "#6b7280", fontSize: "0.875rem" }}>${item.spent.toLocaleString()} / ${item.budget.toLocaleString()}</span>
              </div>
              <div style={{ background: "#f3f4f6", height: "8px", borderRadius: "9999px", overflow: "hidden" }}>
                <div style={{
                  height: "100%",
                  width: `${(item.spent / item.budget) * 100}%`,
                  background: (item.spent / item.budget) > 0.9 ? "#ef4444" : "#10b981",
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
