import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FileUpload } from '../FileUpload';

describe('FileUpload', () => {
  it('should render upload area', () => {
    render(<FileUpload />);
    expect(screen.getByText('Upload Data File')).toBeInTheDocument();
    expect(screen.getByText(/Drag and drop/)).toBeInTheDocument();
  });

  it('should render browse button', () => {
    render(<FileUpload />);
    expect(screen.getByTestId('browse-button')).toBeInTheDocument();
  });

  it('should have file input', () => {
    render(<FileUpload />);
    expect(screen.getByTestId('file-input')).toBeInTheDocument();
  });

  it('should have upload icon', () => {
    const { container } = render(<FileUpload />);
    const icon = container.querySelector('.upload-icon');
    expect(icon).toHaveTextContent('📁');
  });

  it('should render file upload div with proper class', () => {
    const { container } = render(<FileUpload />);
    expect(container.querySelector('.file-upload')).toBeInTheDocument();
  });
});
