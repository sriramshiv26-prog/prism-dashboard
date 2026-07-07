import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { VisualizationGrid } from '../VisualizationGrid';

describe('VisualizationGrid', () => {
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
        --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.15);
      }
    `;
    document.head.appendChild(style);
  });

  const mockVizs = [
    { id: 'line', name: 'Line Chart', icon: '📈' },
    { id: 'bar', name: 'Bar Chart', icon: '📊' },
    { id: 'pie', name: 'Pie Chart', icon: '🥧' }
  ];

  it('should render all visualization cards', () => {
    render(<VisualizationGrid visualizations={mockVizs} />);
    expect(screen.getByText('Line Chart')).toBeInTheDocument();
    expect(screen.getByText('Bar Chart')).toBeInTheDocument();
    expect(screen.getByText('Pie Chart')).toBeInTheDocument();
  });

  it('should set active state on click', async () => {
    const user = userEvent.setup();
    render(<VisualizationGrid visualizations={mockVizs} />);

    const lineCard = screen.getByTestId('viz-line');
    await user.click(lineCard);

    expect(lineCard).toHaveClass('active');
  });

  it('should call onSelectVisualization callback', async () => {
    const user = userEvent.setup();
    const handleSelect = jest.fn();
    render(
      <VisualizationGrid
        visualizations={mockVizs}
        onSelectVisualization={handleSelect}
      />
    );

    await user.click(screen.getByTestId('viz-bar'));
    expect(handleSelect).toHaveBeenCalledWith('bar');
  });

  it('should update active state when selecting different viz', async () => {
    const user = userEvent.setup();
    render(<VisualizationGrid visualizations={mockVizs} />);

    const lineCard = screen.getByTestId('viz-line');
    const barCard = screen.getByTestId('viz-bar');

    await user.click(lineCard);
    expect(lineCard).toHaveClass('active');

    await user.click(barCard);
    expect(barCard).toHaveClass('active');
    expect(lineCard).not.toHaveClass('active');
  });

  it('should render section title', () => {
    render(<VisualizationGrid visualizations={mockVizs} />);
    expect(screen.getByText('Visualization Options')).toBeInTheDocument();
  });
});
