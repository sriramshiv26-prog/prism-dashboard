import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../Button';

describe('Button', () => {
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

  it('should render button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('should apply primary variant by default', () => {
    const { container } = render(<Button>Primary</Button>);
    expect(container.querySelector('.btn-primary')).toBeInTheDocument();
  });

  it('should apply secondary variant when specified', () => {
    const { container } = render(<Button variant="secondary">Secondary</Button>);
    expect(container.querySelector('.btn-secondary')).toBeInTheDocument();
  });

  it('should handle click events', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);

    await user.click(screen.getByText('Click'));
    expect(handleClick).toHaveBeenCalled();
  });

  it('should respect disabled state', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(
      <Button onClick={handleClick} disabled>
        Disabled
      </Button>
    );

    await user.click(screen.getByText('Disabled'));
    expect(handleClick).not.toHaveBeenCalled();
  });
});
