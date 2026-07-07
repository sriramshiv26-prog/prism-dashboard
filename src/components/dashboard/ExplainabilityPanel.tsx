import React, { useState } from 'react';
import './ExplainabilityPanel.css';

interface ExplanationSection {
  title: string;
  icon: string;
  content: string;
}

interface ExplainabilityPanelProps {
  sections: ExplanationSection[];
}

export const ExplainabilityPanel: React.FC<ExplainabilityPanelProps> = ({ sections }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <div className="explainability-panel">
      <div className="panel-title">
        <span>💡</span> Why This Visualization?
      </div>
      <div className="sections">
        {sections.map((section, idx) => (
          <div key={idx} className={`section ${expandedIndex === idx ? 'expanded' : ''}`}>
            <button
              className="section-header"
              onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
            >
              <span className="section-icon">{section.icon}</span>
              <span className="section-title">{section.title}</span>
              <span className="expand-icon">{expandedIndex === idx ? '−' : '+'}</span>
            </button>
            {expandedIndex === idx && (
              <div className="section-content">{section.content}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
