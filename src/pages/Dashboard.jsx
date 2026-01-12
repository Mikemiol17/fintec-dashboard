import React, { useState, useEffect } from "react";

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    totalRevenue: 0,
    totalExpenses: 0,
    netProfit: 0,
    activeUsers: 0,
    revenueChange: 0,
    expenseChange: 0,
    profitMargin: 0
  });
  const [hasData, setHasData] = useState(false);

  // Load data from localStorage or analytics state
  useEffect(() => {
    const savedData = localStorage.getItem('fintecDashboardData');
    console.log('Loading from localStorage:', savedData);
    if (savedData) {
      const data = JSON.parse(savedData);
      console.log('Parsed data:', data);
      setDashboardData(data);
      setHasData(true);
    }
  }, []);

  // Listen for custom events from Analytics page
  useEffect(() => {
    console.log('Setting up Dashboard event listener...');
    
    const handleDataUpdate = (event) => {
      console.log('🎉 Dashboard received data update:', event.detail);
      const newData = event.detail;
      
      // Force a re-render by updating state in a separate call
      setDashboardData(newData);
      setHasData(true);
      localStorage.setItem('fintecDashboardData', JSON.stringify(newData));
      
      // Additional trigger to ensure re-render
      setTimeout(() => {
        setHasData(prev => prev);
      }, 0);
    };

    window.addEventListener('dashboardDataUpdate', handleDataUpdate);
    console.log('✅ Dashboard event listener added successfully');
    
    return () => {
      console.log('❌ Dashboard event listener removed');
      window.removeEventListener('dashboardDataUpdate', handleDataUpdate);
    };
  }, []);

  const calculateStats = () => {
    const revenue = dashboardData.totalRevenue;
    const expenses = dashboardData.totalExpenses;
    const profit = revenue - expenses;
    const margin = revenue > 0 ? ((profit / revenue) * 100).toFixed(1) : 0;
    
    return {
      ...dashboardData,
      netProfit: profit,
      profitMargin: margin
    };
  };

  const stats = calculateStats();
  
  // Debug logging
  console.log('Dashboard render - hasData:', hasData);
  console.log('Dashboard render - dashboardData:', dashboardData);
  console.log('Dashboard render - stats:', stats);

  return (
    <div style={{ animation: "slideIn 0.3s ease" }}>
      <h1 style={{ marginBottom: "2rem" }}>💼 FinTec Dashboard</h1>
      
      {/* Debug Display */}
      <div style={{ backgroundColor: '#fef3c7', padding: '1rem', borderRadius: '0.5rem', marginBottom: '2rem', border: '1px solid #f59e0b' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#92400e' }}>🐛 Dashboard Debug</h4>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>hasData: {hasData.toString()}</p>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>totalExpenses: ${stats.totalExpenses.toFixed(2)}</p>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>totalRevenue: ${stats.totalRevenue.toFixed(2)}</p>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>netProfit: ${stats.netProfit.toFixed(2)}</p>
      </div>

      {!hasData ? (
        <div
          style={{
            background: "white",
            padding: "3rem",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📊</div>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#374151", marginBottom: "1rem" }}>
            Welcome to Your Dashboard
          </h2>
          <p style={{ fontSize: "1rem", color: "#6b7280", marginBottom: "2rem" }}>
            Start by adding your financial data in the Analytics section to see your dashboard come to life.
          </p>
          <button
            onClick={() => {
              // Find the parent component and trigger navigation
              const event = new CustomEvent('navigateToPage', { detail: 'analytics' });
              window.dispatchEvent(event);
              
              // Fallback: try to find and click the analytics tab
              setTimeout(() => {
                const tabs = document.querySelectorAll('button');
                for (let tab of tabs) {
                  if (tab.textContent.includes('Analytics')) {
                    tab.click();
                    break;
                  }
                }
              }, 100);
            }}
            style={{
              padding: "0.75rem 2rem",
              backgroundColor: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "0.5rem",
              fontWeight: "600",
              cursor: "pointer",
              fontSize: "1rem",
              transition: "all 0.2s ease"
            }}
          >
            📈 Go to Analytics
          </button>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1.5rem",
              marginBottom: "2rem",
            }}
          >
            <div
              style={{
                background: "white",
                padding: "1.5rem",
                borderRadius: "12px",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              }}
            >
              <p
                style={{
                  color: "#6b7280",
                  fontSize: "0.875rem",
                  marginBottom: "0.5rem",
                }}
              >
                Total Revenue
              </p>
              <h3
                style={{
                  color: "#3b82f6",
                  marginBottom: "0.5rem",
                  margin: "0.5rem 0 0 0",
                }}
              >
                ${stats.totalRevenue > 0 ? `$${stats.totalRevenue.toFixed(2)}` : '$0.00'}
              </h3>
              <p
                style={{
                  color: "#10b981",
                  fontSize: "0.875rem",
                }}
              >
                📈 {stats.revenueChange > 0 ? `+${stats.revenueChange}%` : `${stats.revenueChange}%`} from last month
              </p>
            </div>

            <div
              style={{
                background: "white",
                padding: "1.5rem",
                borderRadius: "12px",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              }}
            >
              <p
                style={{
                  color: "#6b7280",
                  fontSize: "0.875rem",
                  marginBottom: "0.5rem",
                }}
              >
                Total Expenses
              </p>
              <h3
                style={{
                  color: "#ef4444",
                  marginBottom: "0.5rem",
                  margin: "0.5rem 0 0 0",
                }}
              >
                ${stats.totalExpenses > 0 ? `$${stats.totalExpenses.toFixed(2)}` : '$0.00'}
              </h3>
              <p
                style={{
                  color: "#ef4444",
                  fontSize: "0.875rem",
                }}
              >
                📉 {stats.expenseChange > 0 ? `+${stats.expenseChange}%` : `${stats.expenseChange}%`} from last month
              </p>
            </div>

            <div
              style={{
                background: "white",
                padding: "1.5rem",
                borderRadius: "12px",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              }}
            >
              <p
                style={{
                  color: "#6b7280",
                  fontSize: "0.875rem",
                  marginBottom: "0.5rem",
                }}
              >
                Net Profit
              </p>
              <h3
                style={{
                  color: "#10b981",
                  marginBottom: "0.5rem",
                  margin: "0.5rem 0 0 0",
                }}
              >
                ${stats.netProfit > 0 ? `$${stats.netProfit.toFixed(2)}` : '$0.00'}
              </h3>
              <p
                style={{
                  color: "#10b981",
                  fontSize: "0.875rem",
                }}
              >
                📊 Profit Margin: {stats.profitMargin}%
              </p>
            </div>

            <div
              style={{
                background: "white",
                padding: "1.5rem",
                borderRadius: "12px",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              }}
            >
              <p
                style={{
                  color: "#6b7280",
                  fontSize: "0.875rem",
                  marginBottom: "0.5rem",
                }}
              >
                Active Users
              </p>
              <h3
                style={{
                  color: "#8b5cf6",
                  marginBottom: "0.5rem",
                  margin: "0.5rem 0 0 0",
                }}
              >
                {stats.activeUsers > 0 ? stats.activeUsers : '0'}
              </h3>
              <p
                style={{
                  color: "#8b5cf6",
                  fontSize: "0.875rem",
                }}
              >
                👥 {stats.activeUsers > 0 ? '+12 new users' : 'No users yet'}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
