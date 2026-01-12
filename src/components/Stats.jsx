import React from 'react';

export function StatsSummary({ stats }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
      {stats.map((stat, index) => (
        <div
          key={index}
          style={{
            background: 'white',
            borderRadius: '0.5rem',
            padding: '1.5rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ color: '#6b7280', fontSize: '0.875rem', fontWeight: 500 }}>{stat.label}</span>
            {stat.icon && <span style={{ fontSize: '1.25rem' }}>{stat.icon}</span>}
          </div>
          <h3 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#111827', margin: 0, marginBottom: '0.25rem' }}>{stat.value}</h3>
          <p style={{ color: stat.changeColor || '#10b981', fontSize: '0.75rem', fontWeight: 500 }}>
            {stat.trend} {stat.change}
          </p>
        </div>
      ))}
    </div>
  );
}
