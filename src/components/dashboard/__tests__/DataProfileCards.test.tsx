import React from 'react';
import { render, screen } from '@testing-library/react';
import { DataProfileCards } from '../DataProfileCards';

describe('DataProfileCards', () => {
  beforeAll(() => {
    // Inject CSS variables and component styles for testing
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

  const mockProfile = {
    rows: 10000,
    columns: 45,
    types: 8,
    recordsPerSecond: 2500
  };

  it('should render 4 profile cards', () => {
    render(<DataProfileCards profile={mockProfile} />);
    expect(screen.getAllByTestId(/profile-card-/)).toHaveLength(4);
  });

  it('should display correct values', () => {
    render(<DataProfileCards profile={mockProfile} />);
    expect(screen.getByText('10,000')).toBeInTheDocument();
    expect(screen.getByText('45')).toBeInTheDocument();
    expect(screen.getByText('8')).toBeInTheDocument();
  });

  it('should display labels', () => {
    render(<DataProfileCards profile={mockProfile} />);
    expect(screen.getByText('ROWS')).toBeInTheDocument();
    expect(screen.getByText('COLUMNS')).toBeInTheDocument();
  });

  it('should display units', () => {
    render(<DataProfileCards profile={mockProfile} />);
    expect(screen.getByText('records')).toBeInTheDocument();
    expect(screen.getByText('fields')).toBeInTheDocument();
  });
});
