import { useState, useCallback } from 'react';

export interface DataProfile {
  rows: number;
  columns: number;
  types: number;
  recordsPerSecond: number;
}

export interface Recommendation {
  visualization: string;
  icon: string;
  confidence: number;
  reasoning: string;
}

interface DashboardState {
  dataProfile: DataProfile | null;
  recommendation: Recommendation | null;
  selectedVisualization: string | null;
  alternatives: Array<{ id: string; name: string; confidence: number }>;
}

export const useDashboard = () => {
  const [state, setState] = useState<DashboardState>({
    dataProfile: null,
    recommendation: null,
    selectedVisualization: null,
    alternatives: []
  });

  const setDataProfile = useCallback((profile: DataProfile) => {
    setState((prev) => ({ ...prev, dataProfile: profile }));
  }, []);

  const setRecommendation = useCallback((recommendation: Recommendation) => {
    setState((prev) => ({ ...prev, recommendation }));
  }, []);

  const selectVisualization = useCallback((vizId: string) => {
    setState((prev) => ({ ...prev, selectedVisualization: vizId }));
  }, []);

  const setAlternatives = useCallback(
    (alternatives: Array<{ id: string; name: string; confidence: number }>) => {
      setState((prev) => ({ ...prev, alternatives }));
    },
    []
  );

  return {
    ...state,
    setDataProfile,
    setRecommendation,
    selectVisualization,
    setAlternatives
  };
};
