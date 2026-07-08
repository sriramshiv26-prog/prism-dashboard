import { renderHook, act } from '@testing-library/react';
import { useDashboard } from './useDashboard';

describe('useDashboard', () => {
  it('should initialize with null values', () => {
    const { result } = renderHook(() => useDashboard());

    expect(result.current.dataProfile).toBeNull();
    expect(result.current.recommendation).toBeNull();
    expect(result.current.selectedVisualization).toBeNull();
  });

  it('should set data profile', () => {
    const { result } = renderHook(() => useDashboard());
    const profile = { rows: 1000, columns: 10, types: 5, recordsPerSecond: 100 };

    act(() => {
      result.current.setDataProfile(profile);
    });

    expect(result.current.dataProfile).toEqual(profile);
  });

  it('should set recommendation', () => {
    const { result } = renderHook(() => useDashboard());
    const rec = {
      visualization: 'Bar Chart',
      icon: '📊',
      confidence: 0.9,
      reasoning: 'Good for categorical data'
    };

    act(() => {
      result.current.setRecommendation(rec);
    });

    expect(result.current.recommendation).toEqual(rec);
  });

  it('should select visualization', () => {
    const { result } = renderHook(() => useDashboard());

    act(() => {
      result.current.selectVisualization('bar-chart');
    });

    expect(result.current.selectedVisualization).toBe('bar-chart');
  });

  it('should set alternatives', () => {
    const { result } = renderHook(() => useDashboard());
    const alts = [
      { id: 'line', name: 'Line Chart', confidence: 0.85 }
    ];

    act(() => {
      result.current.setAlternatives(alts);
    });

    expect(result.current.alternatives).toEqual(alts);
  });
});
