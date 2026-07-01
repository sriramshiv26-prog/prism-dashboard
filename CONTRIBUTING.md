# Contributing to Prism Dashboard Framework

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing.

## Code of Conduct

Be respectful, inclusive, and professional in all interactions.

## How to Contribute

### Reporting Bugs

- Use GitHub Issues to report bugs
- Provide clear description, steps to reproduce, expected vs actual behavior
- Include version, environment, and relevant code snippets

### Proposing Features

- Check existing issues first (may already be planned or discussed)
- Create an issue describing the feature with use cases
- Discuss before implementing major changes

### Submitting Changes

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make changes with clear, descriptive commits
4. Add/update tests for your changes
5. Update documentation as needed
6. Push to your fork
7. Open a Pull Request with detailed description

### Development Setup

```bash
git clone https://github.com/YOUR_USERNAME/prism-dashboard.git
cd prism-dashboard
npm install
npm run dev
```

### Testing

```bash
npm test                # Run all tests
npm run test:watch     # Watch mode
npm run test:coverage  # Coverage report
```

### Style Guide

- Use TypeScript for type safety
- Follow ESLint rules (run `npm run lint`)
- Format code with Prettier
- Write clear, self-documenting code
- Add JSDoc comments for complex functions

### Commit Messages

- Clear, concise commit messages
- Format: `type: description` (e.g., `feat: Add Heatmap component`)
- Types: feat, fix, docs, style, refactor, test, chore

### Pull Request Process

1. Ensure all tests pass
2. Update README if needed
3. Describe changes clearly
4. Reference related issues
5. Request review from maintainers

## Questions?

Open an issue or start a discussion. Community is here to help!

---

Thank you for contributing to Prism Dashboard Framework! ❤️
