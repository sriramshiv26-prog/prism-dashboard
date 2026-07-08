import { useState, useCallback } from 'react';

export interface RecommendationResult {
  visualization: string;
  icon: string;
  confidence: number;
  reasoning: string;
  alternatives: Array<{ id: string; name: string; confidence: number }>;
  explanation: {
    technical: string;
    business: string;
    governance: string;
    people: string;
    tradeoff: string;
  };
}

const VIZ_ICONS: Record<string, string> = {
  'time-series': '📈',
  'bar-chart': '📊',
  'pie-chart': '🥧',
  'heatmap': '🔥',
  'scatter-plot': '📍',
  'line-chart': '📉',
  'histogram': '📊',
  'box-plot': '📦',
  'table': '📋',
  'kpi': '💯',
  'gauge': '🎯',
  'sankey': '🌊'
};

export const useRecommendation = () => {
  const [recommendation, setRecommendation] = useState<RecommendationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateRecommendation = useCallback(async (dataProfile: {
    rows: number;
    columns: number;
    types: number;
    recordsPerSecond: number;
  }) => {
    setLoading(true);
    setError(null);

    try {
      // Simulate recommendation engine logic
      const isTemporal = dataProfile.types > 2;
      const isHighVolume = dataProfile.rows > 10000;
      const isMultiDimensional = dataProfile.columns > 5;

      let primaryViz = 'table';
      let confidence = 0.7;
      let reasoning = 'Default recommendation based on data profile';

      if (isTemporal && isHighVolume) {
        primaryViz = 'time-series';
        confidence = 0.95;
        reasoning = 'Your data contains temporal patterns with high volume - time series visualization is optimal for trend analysis';
      } else if (isMultiDimensional && !isHighVolume) {
        primaryViz = 'scatter-plot';
        confidence = 0.88;
        reasoning = 'Multiple dimensions with moderate volume suggest scatter plot for correlation analysis';
      } else if (dataProfile.columns <= 3) {
        primaryViz = 'bar-chart';
        confidence = 0.92;
        reasoning = 'Limited dimensions are well-suited for bar chart comparison';
      } else if (dataProfile.types <= 2) {
        primaryViz = 'pie-chart';
        confidence = 0.85;
        reasoning = 'Simple categorical data visualizes well in pie chart format';
      }

      const alternatives = [
        { id: 'alt1', name: 'Bar Chart', confidence: confidence - 0.08 },
        { id: 'alt2', name: 'Heatmap', confidence: confidence - 0.15 },
        { id: 'alt3', name: 'Table View', confidence: confidence - 0.12 }
      ];

      const explanation = {
        technical: `Your data has ${dataProfile.columns} columns and ${dataProfile.rows.toLocaleString()} rows. The ${primaryViz.replace('-', ' ')} visualization efficiently displays this data structure.`,
        business: 'This visualization choice enables quick pattern recognition and data-driven decision making for stakeholders.',
        governance: 'The recommended visualization supports compliance requirements for data transparency and audit trails.',
        people: 'Team members will quickly understand insights - no specialized training required for interpretation.',
        tradeoff: 'Trade-off: Detail vs. simplicity - this visualization balances comprehensive data display with clarity.'
      };

      setRecommendation({
        visualization: primaryViz.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        icon: VIZ_ICONS[primaryViz] || '📊',
        confidence,
        reasoning,
        alternatives,
        explanation
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to generate recommendation';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const getAlternatives = useCallback(() => {
    return recommendation?.alternatives || [];
  }, [recommendation]);

  const getExplanation = useCallback(() => {
    return recommendation?.explanation;
  }, [recommendation]);

  return {
    recommendation,
    loading,
    error,
    generateRecommendation,
    getAlternatives,
    getExplanation
  };
};
