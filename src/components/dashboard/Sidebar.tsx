import React, { useState } from 'react';
import './Sidebar.css';

export const Sidebar: React.FC = () => {
  const [activeNav, setActiveNav] = useState('dashboard');

  const navSections = [
    {
      label: 'Menu',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'data', label: 'Data', icon: '📁' },
        { id: 'analysis', label: 'Analysis', icon: '🔍' },
      ]
    },
    {
      label: 'Settings',
      items: [
        { id: 'settings', label: 'Settings', icon: '⚙️' },
        { id: 'help', label: 'Help', icon: '❓' },
      ]
    }
  ];

  return (
    <aside className="sidebar">
      <div className="logo-section">
        <div className="logo-icon">📈</div>
        <div className="logo-text">Prism</div>
      </div>

      {navSections.map((section) => (
        <nav key={section.label} className="nav-section">
          <div className="nav-section-label">{section.label}</div>
          <div className="nav-items">
            {section.items.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
                onClick={() => setActiveNav(item.id)}
                data-testid={`nav-${item.id}`}
              >
                <span className="icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      ))}

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="avatar">JD</div>
          <div className="user-info">
            <div className="user-name">John Doe</div>
            <div className="user-status">Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
};
