import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AlternativesList } from '../AlternativesList';

describe('AlternativesList', () => {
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

  const mockAlts = [
    { id: 'bar', name: 'Bar Chart', confidence: 0.88 },
    { id: 'scatter', name: 'Scatter Plot', confidence: 0.82 }
  ];

  it('should render all alternatives', () => {
    render(<AlternativesList alternatives={mockAlts} />);
    expect(screen.getByText('Bar Chart')).toBeInTheDocument();
    expect(screen.getByText('Scatter Plot')).toBeInTheDocument();
  });

  it('should display confidence scores', () => {
    render(<AlternativesList alternatives={mockAlts} />);
    expect(screen.getByText('88%')).toBeInTheDocument();
    expect(screen.getByText('82%')).toBeInTheDocument();
  });

  it('should call callback on click', async () => {
    const user = userEvent.setup();
    const handleSelect = jest.fn();
    render(
      <AlternativesList alternatives={mockAlts} onSelectAlternative={handleSelect} />
    );

    await user.click(screen.getByTestId('alt-bar'));
    expect(handleSelect).toHaveBeenCalledWith('bar');
  });
});
