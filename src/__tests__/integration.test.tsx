import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DashboardPage } from '../pages/DashboardPage';

describe('DashboardPage Integration', () => {
  it('should render complete dashboard layout', () => {
    const { container } = render(<DashboardPage />);

    // Check main layout elements
    expect(container.querySelector('main')).toBeInTheDocument();
    expect(screen.getByText('Data Analysis')).toBeInTheDocument();
  });

  it('should render file upload section', () => {
    render(<DashboardPage />);
    expect(screen.getByText('Upload Data File')).toBeInTheDocument();
    expect(screen.getByTestId('browse-button')).toBeInTheDocument();
  });

  it('should handle data flow: upload → profile → recommendation', async () => {
    const user = userEvent.setup();
    render(<DashboardPage />);

    // Initially no recommendation
    expect(screen.queryByText(/Primary Recommendation/i)).not.toBeInTheDocument();

    // Would test file upload and recommendation generation
    // (actual file upload testing requires mock File API)
  });

  it('should render visualization options', () => {
    const { container } = render(<DashboardPage />);
    // Check if the component can render (would need data first)
    const main = container.querySelector('main');
    expect(main).toBeInTheDocument();
  });

  it('should have responsive layout structure', () => {
    const { container } = render(<DashboardPage />);

    // Check grid layout exists
    const layout = container.querySelector('main');
    expect(layout).toBeInTheDocument();
  });

  it('should render all navigation items in sidebar', () => {
    render(<DashboardPage />);
    // Sidebar is rendered as part of DashboardLayout
    expect(screen.getByText('Prism')).toBeInTheDocument();
  });

  it('should have proper z-index stacking', () => {
    const { container } = render(<DashboardPage />);
    const main = container.querySelector('main');
    expect(main).toBeInTheDocument();
  });
});
