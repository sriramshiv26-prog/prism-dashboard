import React, { useState } from 'react';
import './Header.css';

interface HeaderProps {
  breadcrumb?: string[];
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ breadcrumb = [], title }) => {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="header">
      <div className="header-left">
        <div className="breadcrumb">
          {breadcrumb.map((item, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <span className="separator">/</span>}
              <span className="breadcrumb-item">{item}</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className={`header-search ${searchFocused ? 'focused' : ''}`}>
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search data..."
          className="search-input"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          data-testid="search-input"
        />
      </div>

      <div className="header-actions">
        <button className="action-button" title="Notifications" data-testid="notification-btn">🔔</button>
        <button className="action-button" title="Theme" data-testid="theme-btn">🌙</button>
        <button className="action-button" title="Help" data-testid="help-btn">❓</button>
      </div>
    </header>
  );
};
