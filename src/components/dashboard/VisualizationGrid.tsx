import React, { useState } from 'react';
import './VisualizationGrid.css';

interface VisualizationOption {
  id: string;
  name: string;
  icon: string;
}

interface VisualizationGridProps {
  visualizations: VisualizationOption[];
  onSelectVisualization?: (id: string) => void;
}

export const VisualizationGrid: React.FC<VisualizationGridProps> = ({
  visualizations,
  onSelectVisualization
}) => {
  const [activeViz, setActiveViz] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setActiveViz(id);
    onSelectVisualization?.(id);
  };

  return (
    <div className="visualizations-section">
      <h3>Visualization Options</h3>
      <div className="viz-grid">
        {visualizations.map((viz) => (
          <button
            key={viz.id}
            className={`viz-card ${activeViz === viz.id ? 'active' : ''}`}
            onClick={() => handleSelect(viz.id)}
            data-testid={`viz-${viz.id}`}
          >
            <div className="viz-icon">{viz.icon}</div>
            <div className="viz-name">{viz.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
};
