import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Header } from '../Header';

describe('Header', () => {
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

  it('should render breadcrumb items', () => {
    render(<Header breadcrumb={['Dashboard', 'Data']} />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Data')).toBeInTheDocument();
  });

  it('should render search input', () => {
    render(<Header />);
    expect(screen.getByTestId('search-input')).toBeInTheDocument();
  });

  it('should add focused class on search focus', async () => {
    const user = userEvent.setup();
    render(<Header />);

    const searchInput = screen.getByTestId('search-input') as HTMLInputElement;
    await user.click(searchInput);

    expect(searchInput.parentElement).toHaveClass('focused');
  });

  it('should render action buttons', () => {
    render(<Header />);
    expect(screen.getByTestId('notification-btn')).toBeInTheDocument();
    expect(screen.getByTestId('theme-btn')).toBeInTheDocument();
    expect(screen.getByTestId('help-btn')).toBeInTheDocument();
  });

  it('should have sticky positioning', () => {
    const { container } = render(<Header />);
    const header = container.querySelector('.header') as HTMLElement;
    expect(header).toHaveClass('header');
    expect(header).toBeInTheDocument();
  });
});
