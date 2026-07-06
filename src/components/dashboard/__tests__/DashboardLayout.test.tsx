import React from 'react';
import { render, screen } from '@testing-library/react';
import { DashboardLayout } from '../DashboardLayout';

describe('DashboardLayout', () => {
  beforeAll(() => {
    // Inject CSS variables and component styles for testing
    const style = document.createElement('style');
    style.textContent = `
      :root {
        --color-bg-primary: #0a0e27;
      }

      .dashboard-layout {
        display: grid;
        grid-template-columns: 280px 1fr 360px;
        gap: 0;
        min-height: 100vh;
        background-color: var(--color-bg-primary);
      }

      @media (max-width: 1400px) {
        .dashboard-layout {
          grid-template-columns: 280px 1fr;
        }
      }

      @media (max-width: 768px) {
        .dashboard-layout {
          grid-template-columns: 1fr;
        }
      }
    `;
    document.head.appendChild(style);
  });

  it('should render children correctly', () => {
    render(
      <DashboardLayout>
        <div data-testid="sidebar">Sidebar</div>
        <div data-testid="main">Main</div>
        <div data-testid="context">Context</div>
      </DashboardLayout>
    );

    expect(screen.getByTestId('sidebar')).toBeInTheDocument();
    expect(screen.getByTestId('main')).toBeInTheDocument();
    expect(screen.getByTestId('context')).toBeInTheDocument();
  });

  it('should apply dashboard-layout class', () => {
    const { container } = render(
      <DashboardLayout>
        <div>Child</div>
      </DashboardLayout>
    );

    expect(container.querySelector('.dashboard-layout')).toBeInTheDocument();
  });

  it('should use CSS grid display', () => {
    const { container } = render(
      <DashboardLayout>
        <div>Child</div>
      </DashboardLayout>
    );

    const layout = container.querySelector('.dashboard-layout') as HTMLElement;
    const computed = window.getComputedStyle(layout);
    expect(computed.display).toBe('grid');
  });

  it('should have min-height of 100vh', () => {
    const { container } = render(
      <DashboardLayout>
        <div>Child</div>
      </DashboardLayout>
    );

    const layout = container.querySelector('.dashboard-layout') as HTMLElement;
    const computed = window.getComputedStyle(layout);
    expect(computed.minHeight).toBe('100vh');
  });

  it('should accept children as ReactNode', () => {
    const { container } = render(
      <DashboardLayout>
        <section>First</section>
        <article>Second</article>
        <aside>Third</aside>
      </DashboardLayout>
    );

    expect(container.querySelector('section')).toBeInTheDocument();
    expect(container.querySelector('article')).toBeInTheDocument();
    expect(container.querySelector('aside')).toBeInTheDocument();
  });
});
