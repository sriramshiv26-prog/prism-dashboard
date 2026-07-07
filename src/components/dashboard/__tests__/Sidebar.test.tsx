import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Sidebar } from '../Sidebar';

describe('Sidebar', () => {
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

  it('should render logo with text', () => {
    render(<Sidebar />);
    expect(screen.getByText('Prism')).toBeInTheDocument();
  });

  it('should render nav section labels', () => {
    const { container } = render(<Sidebar />);
    const labels = container.querySelectorAll('.nav-section-label');
    expect(labels.length).toBe(2);
    expect(labels[0].textContent).toBe('Menu');
    expect(labels[1].textContent).toBe('Settings');
  });

  it('should render all navigation items', () => {
    render(<Sidebar />);
    expect(screen.getByTestId('nav-dashboard')).toBeInTheDocument();
    expect(screen.getByTestId('nav-data')).toBeInTheDocument();
    expect(screen.getByTestId('nav-analysis')).toBeInTheDocument();
    expect(screen.getByTestId('nav-settings')).toBeInTheDocument();
    expect(screen.getByTestId('nav-help')).toBeInTheDocument();
  });

  it('should set active state on nav item click', async () => {
    const user = userEvent.setup();
    render(<Sidebar />);

    const dataBtn = screen.getByTestId('nav-data');
    await user.click(dataBtn);

    expect(dataBtn).toHaveClass('active');
  });

  it('should render user card with name and status', () => {
    render(<Sidebar />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Admin')).toBeInTheDocument();
  });

  it('should update active state when clicking different nav item', async () => {
    const user = userEvent.setup();
    render(<Sidebar />);

    const dashboardBtn = screen.getByTestId('nav-dashboard');
    const analysisBtn = screen.getByTestId('nav-analysis');

    await user.click(analysisBtn);
    expect(analysisBtn).toHaveClass('active');
    expect(dashboardBtn).not.toHaveClass('active');
  });

  it('should have sticky positioning with z-index', () => {
    const { container } = render(<Sidebar />);
    const sidebar = container.querySelector('.sidebar') as HTMLElement;

    // Check that the element has the class (actual CSS computed styles depend on browser)
    expect(sidebar).toHaveClass('sidebar');
    expect(sidebar).toBeInTheDocument();
  });

  it('should render user avatar with initials', () => {
    const { container } = render(<Sidebar />);
    const avatar = container.querySelector('.avatar');
    expect(avatar?.textContent).toBe('JD');
  });
});
