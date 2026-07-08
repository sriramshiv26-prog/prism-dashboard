import React from 'react';
import './ContextPanel.css';

interface ContextPanelProps {
  recommendationStatus: string;
  confidence: number;
  crownJewels: string[];
  complianceFrameworks: string[];
  riskLevel: 'low' | 'medium' | 'high';
}

export const ContextPanel: React.FC<ContextPanelProps> = ({
  recommendationStatus,
  confidence,
  crownJewels,
  complianceFrameworks,
  riskLevel
}) => {
  const getRiskColor = () => {
    switch (riskLevel) {
      case 'low': return 'var(--color-success)';
      case 'medium': return 'var(--color-warning)';
      case 'high': return 'var(--color-error)';
    }
  };

  return (
    <aside className="context-panel">
      <div className="context-section">
        <span className="context-label">Recommendation Status</span>
        <div className="recommendation-status">
          <div className="status-dot"></div>
          <div className="status-info">
            <span className="status-type">{recommendationStatus}</span>
            <span className="status-confidence">{Math.round(confidence * 100)}% confidence</span>
          </div>
        </div>
      </div>

      <div className="context-section">
        <span className="context-label">Crown Jewels Affected</span>
        <div className="jewels-list">
          {crownJewels.map((jewel, idx) => (
            <div key={idx} className="jewel-item">
              👑 {jewel}
            </div>
          ))}
        </div>
      </div>

      <div className="context-section">
        <span className="context-label">Compliance Status</span>
        <div className="compliance-list">
          {complianceFrameworks.map((framework, idx) => (
            <div key={idx} className="compliance-item">
              ✓ {framework}
            </div>
          ))}
        </div>
      </div>

      <div className="context-section">
        <span className="context-label">Risk Assessment</span>
        <div className="risk-meter">
          <div className="risk-label">Level: {riskLevel.toUpperCase()}</div>
          <div
            className="risk-indicator"
            style={{ backgroundColor: getRiskColor() }}
          ></div>
        </div>
      </div>
    </aside>
  );
};
