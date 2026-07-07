import React from 'react';
import './RecommendationCard.css';

interface Recommendation {
  visualization: string;
  icon: string;
  confidence: number;
  reasoning: string;
}

interface RecommendationCardProps {
  recommendation: Recommendation;
  onSelectAlternative?: (alt: string) => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  recommendation,
  onSelectAlternative
}) => {
  return (
    <div className="recommendation-container">
      <div className="recommendation-header">
        <h2 className="recommendation-title">Primary Recommendation</h2>
        <div className="confidence-badge">
          {Math.round(recommendation.confidence * 100)}% Confidence
        </div>
      </div>

      <div className="recommendation-body">
        <div className="primary-recommendation">
          <div className="recommendation-icon">{recommendation.icon}</div>
          <div className="recommendation-info">
            <span className="recommendation-label">Recommended Visualization</span>
            <h3 className="visualization-name">{recommendation.visualization}</h3>
            <p className="reasoning">{recommendation.reasoning}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
