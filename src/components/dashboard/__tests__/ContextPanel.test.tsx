import React from 'react';
import { render, screen } from '@testing-library/react';
import { ContextPanel } from '../ContextPanel';

describe('ContextPanel', () => {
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
        --color-success: #10b981;
        --color-warning: #f59e0b;
        --color-error: #ef4444;
        --font-primary: 'Inter', system-ui, -apple-system, sans-serif;
        --gradient-primary: linear-gradient(135deg, #3b82f6 0%, #1e40af 100%);
        --shadow-glow: 0 0 32px rgba(59, 130, 246, 0.15);
      }
    `;
    document.head.appendChild(style);
  });

  const mockProps = {
    recommendationStatus: 'Time Series',
    confidence: 0.95,
    crownJewels: ['Customer Data'],
    complianceFrameworks: ['GDPR', 'SOC2'],
    riskLevel: 'low' as const
  };

  it('should render recommendation status', () => {
    render(<ContextPanel {...mockProps} />);
    expect(screen.getByText('Time Series')).toBeInTheDocument();
    expect(screen.getByText('95% confidence')).toBeInTheDocument();
  });

  it('should render crown jewels', () => {
    render(<ContextPanel {...mockProps} />);
    expect(screen.getByText(/Customer Data/)).toBeInTheDocument();
  });

  it('should render compliance frameworks', () => {
    render(<ContextPanel {...mockProps} />);
    expect(screen.getByText(/GDPR/)).toBeInTheDocument();
    expect(screen.getByText(/SOC2/)).toBeInTheDocument();
  });

  it('should render risk level', () => {
    render(<ContextPanel {...mockProps} />);
    expect(screen.getByText(/LOW/)).toBeInTheDocument();
  });
});
