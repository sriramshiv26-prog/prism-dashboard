import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useRecommendation } from '../useRecommendation';

describe('useRecommendation', () => {
  it('should initialize with null recommendation', () => {
    const { result } = renderHook(() => useRecommendation());

    expect(result.current.recommendation).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('should generate recommendation from data profile', async () => {
    const { result } = renderHook(() => useRecommendation());

    const profile = {
      rows: 15000,
      columns: 8,
      types: 5,
      recordsPerSecond: 3000
    };

    await act(async () => {
      await result.current.generateRecommendation(profile);
    });

    expect(result.current.recommendation).not.toBeNull();
    expect(result.current.recommendation?.visualization).toBeTruthy();
    expect(result.current.recommendation?.confidence).toBeGreaterThan(0);
    expect(result.current.loading).toBe(false);
  });

  it('should return alternatives', async () => {
    const { result } = renderHook(() => useRecommendation());

    const profile = {
      rows: 10000,
      columns: 5,
      types: 3,
      recordsPerSecond: 2000
    };

    await act(async () => {
      await result.current.generateRecommendation(profile);
    });

    const alternatives = result.current.getAlternatives();
    expect(alternatives.length).toBeGreaterThan(0);
    expect(alternatives[0]).toHaveProperty('id');
    expect(alternatives[0]).toHaveProperty('name');
    expect(alternatives[0]).toHaveProperty('confidence');
  });

  it('should return explanation object', async () => {
    const { result } = renderHook(() => useRecommendation());

    const profile = {
      rows: 5000,
      columns: 4,
      types: 2,
      recordsPerSecond: 1000
    };

    await act(async () => {
      await result.current.generateRecommendation(profile);
    });

    const explanation = result.current.getExplanation();
    expect(explanation).toHaveProperty('technical');
    expect(explanation).toHaveProperty('business');
    expect(explanation).toHaveProperty('governance');
    expect(explanation).toHaveProperty('people');
    expect(explanation).toHaveProperty('tradeoff');
  });

  it('should have recommendation icon', async () => {
    const { result } = renderHook(() => useRecommendation());

    const profile = {
      rows: 20000,
      columns: 10,
      types: 6,
      recordsPerSecond: 4000
    };

    await act(async () => {
      await result.current.generateRecommendation(profile);
    });

    expect(result.current.recommendation?.icon).toBeTruthy();
  });
});
