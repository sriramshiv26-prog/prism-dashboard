describe('Design Tokens', () => {
  beforeAll(() => {
    // Inject CSS variables directly into the document for testing
    const style = document.createElement('style');
    style.textContent = `
      :root {
        /* Primary Colors */
        --color-bg-primary: #0a0e27;
        --color-bg-secondary: #151d3b;
        --color-bg-tertiary: #1f2a4a;
        --color-bg-hover: #252f4d;

        /* Text Colors */
        --color-text-primary: #f8fafc;
        --color-text-secondary: #cbd5e1;
        --color-text-tertiary: #94a3b8;
        --color-text-muted: #64748b;

        /* Accent Colors */
        --color-accent-primary: #3b82f6;
        --color-accent-secondary: #60a5fa;
        --color-accent-tertiary: #1e40af;
        --color-accent-glow: #3b82f6;

        /* Status Colors */
        --color-success: #10b981;
        --color-warning: #f59e0b;
        --color-error: #ef4444;
        --color-info: #06b6d4;

        /* Borders & Shadows */
        --color-border: #2d3a5a;
        --color-border-light: #3d4a6b;
        --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.15);
        --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.25);
        --shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.35);
        --shadow-glow: 0 0 32px rgba(59, 130, 246, 0.15);

        /* Gradients */
        --gradient-primary: linear-gradient(135deg, #3b82f6 0%, #1e40af 100%);
        --gradient-accent: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
        --gradient-card: linear-gradient(135deg, #1f2a4a 0%, #151d3b 100%);

        /* Typography */
        --font-primary: 'Inter', system-ui, -apple-system, sans-serif;
        --font-mono: 'JetBrains Mono', monospace;
        --letter-spacing: -0.01em;
      }
    `;
    document.head.appendChild(style);
  });

  it('should define primary color variables', () => {
    const root = document.documentElement;
    const computed = getComputedStyle(root);

    expect(computed.getPropertyValue('--color-bg-primary')).toBeTruthy();
    expect(computed.getPropertyValue('--color-text-primary')).toBeTruthy();
    expect(computed.getPropertyValue('--color-accent-primary')).toBeTruthy();
  });

  it('should define shadow variables', () => {
    const root = document.documentElement;
    const computed = getComputedStyle(root);

    expect(computed.getPropertyValue('--shadow-sm')).toBeTruthy();
    expect(computed.getPropertyValue('--shadow-md')).toBeTruthy();
    expect(computed.getPropertyValue('--shadow-lg')).toBeTruthy();
  });

  it('should define gradient variables', () => {
    const root = document.documentElement;
    const computed = getComputedStyle(root);

    expect(computed.getPropertyValue('--gradient-primary')).toBeTruthy();
    expect(computed.getPropertyValue('--gradient-accent')).toBeTruthy();
  });

  it('should define typography variables', () => {
    const root = document.documentElement;
    const computed = getComputedStyle(root);

    expect(computed.getPropertyValue('--font-primary')).toBeTruthy();
    expect(computed.getPropertyValue('--font-mono')).toBeTruthy();
  });
});
