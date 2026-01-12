import React from 'react';

export function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s ease',
      ...( hover && { cursor: 'pointer' })
    }} {...props}>
      {children}
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, change, isPositive = true }) {
  return (
    <Card>
      <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ flex: 1 }}>
          <p style={{ color: '#6b7280', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>{label}</p>
          <h3 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#111827', margin: 0 }}>{value}</h3>
          <p style={{ color: isPositive ? '#10b981' : '#ef4444', fontSize: '0.75rem', fontWeight: 500, marginTop: '0.5rem' }}>
            {isPositive ? '↑' : '↓'} {change} from last month
          </p>
        </div>
        <div style={{ padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: isPositive ? '#d1fae5' : '#fee2e2', fontSize: '1.5rem' }}>
          {Icon}
        </div>
      </div>
    </Card>
  );
}

export function ActionCard({ icon, title, description, onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'white',
        padding: '1.5rem',
        textAlign: 'left',
        border: '2px solid transparent',
        borderRadius: '0.75rem',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        fontSize: 'inherit',
        fontFamily: 'inherit'
      }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
    >
      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{icon}</div>
      <h4 style={{ fontWeight: 600, color: '#111827', marginBottom: '0.25rem' }}>{title}</h4>
      <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>{description}</p>
    </button>
  );
}
