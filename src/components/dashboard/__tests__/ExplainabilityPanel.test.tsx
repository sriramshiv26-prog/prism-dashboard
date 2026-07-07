import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExplainabilityPanel } from '../ExplainabilityPanel';

describe('ExplainabilityPanel', () => {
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

  const mockSections = [
    { title: 'Technical', icon: '⚙️', content: 'Technical details' },
    { title: 'Business', icon: '💼', content: 'Business impact' },
    { title: 'Governance', icon: '📋', content: 'Compliance needs' }
  ];

  it('should render all sections', () => {
    render(<ExplainabilityPanel sections={mockSections} />);
    expect(screen.getByText('Technical')).toBeInTheDocument();
    expect(screen.getByText('Business')).toBeInTheDocument();
  });

  it('should render panel title', () => {
    render(<ExplainabilityPanel sections={mockSections} />);
    expect(screen.getByText(/Why This Visualization/)).toBeInTheDocument();
  });

  it('should expand section on click', async () => {
    const user = userEvent.setup();
    render(<ExplainabilityPanel sections={mockSections} />);

    const businessBtn = screen.getByText('Business');
    await user.click(businessBtn);

    expect(screen.getByText('Business impact')).toBeInTheDocument();
  });

  it('should collapse section on second click', async () => {
    const user = userEvent.setup();
    render(<ExplainabilityPanel sections={mockSections} />);

    const technicalBtn = screen.getByText('Technical');
    await user.click(technicalBtn);

    expect(screen.queryByText('Technical details')).not.toBeInTheDocument();
  });
});
