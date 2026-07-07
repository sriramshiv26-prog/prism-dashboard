import React from 'react';
import { render, screen } from '@testing-library/react';
import { RecommendationCard } from '../RecommendationCard';

describe('RecommendationCard', () => {
  beforeAll(() => {
    const style = document.createElement('style');
    style.textContent = `
      :root {
        --color-bg-primary: #0a0e27;
        --color-bg-secondary: #151d3b;
        --color-bg-tertiary: #1f2a4a;
        --color-bg-hover: #252f4d;
        --color-text-primary: #f8fafc;
        --color-text-secondary: #cbd5e1;
        --color-text-tertiary: #94a3b8;
        --color-text-muted: #64748b;
        --color-accent-primary: #3b82f6;
        --color-accent-secondary: #60a5fa;
        --color-border: #2d3a5a;
        --font-primary: 'Inter', system-ui, -apple-system, sans-serif;
        --gradient-primary: linear-gradient(135deg, #3b82f6 0%, #1e40af 100%);
        --shadow-glow: 0 0 32px rgba(59, 130, 246, 0.15);
      }
    `;
    document.head.appendChild(style);
  });

  const mockRec = {
    visualization: 'Time Series Chart',
    icon: '📈',
    confidence: 0.95,
    reasoning: 'Your data contains temporal patterns'
  };

  it('should render recommendation card', () => {
    render(<RecommendationCard recommendation={mockRec} />);
    expect(screen.getByText('Primary Recommendation')).toBeInTheDocument();
  });

  it('should display visualization name', () => {
    render(<RecommendationCard recommendation={mockRec} />);
    expect(screen.getByText('Time Series Chart')).toBeInTheDocument();
  });

  it('should display confidence percentage', () => {
    render(<RecommendationCard recommendation={mockRec} />);
    expect(screen.getByText('95% Confidence')).toBeInTheDocument();
  });

  it('should display reasoning text', () => {
    render(<RecommendationCard recommendation={mockRec} />);
    expect(screen.getByText('Your data contains temporal patterns')).toBeInTheDocument();
  });

  it('should display icon', () => {
    const { container } = render(<RecommendationCard recommendation={mockRec} />);
    expect(container.querySelector('.recommendation-icon')).toHaveTextContent('📈');
  });
});
