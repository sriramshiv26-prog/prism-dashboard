import React from 'react';
import './AlternativesList.css';

interface Alternative {
  id: string;
  name: string;
  confidence: number;
}

interface AlternativesListProps {
  alternatives: Alternative[];
  onSelectAlternative?: (id: string) => void;
}

export const AlternativesList: React.FC<AlternativesListProps> = ({
  alternatives,
  onSelectAlternative
}) => {
  return (
    <div className="alternatives-section">
      <h4>Alternative Options</h4>
      <div className="alternatives-list">
        {alternatives.map((alt) => (
          <button
            key={alt.id}
            className="alternative-option"
            onClick={() => onSelectAlternative?.(alt.id)}
            data-testid={`alt-${alt.id}`}
          >
            <span className="alt-name">{alt.name}</span>
            <span className="alt-confidence">{Math.round(alt.confidence * 100)}%</span>
          </button>
        ))}
      </div>
    </div>
  );
};
