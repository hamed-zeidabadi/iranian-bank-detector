# Contributing to Iranian Bank Detector

Thank you for your interest in contributing to Iranian Bank Detector! This document provides guidelines and instructions for contributing.

## Code of Conduct

Please be respectful and considerate in all interactions. We welcome contributors from all backgrounds.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/BaseMax/iranian-bank-detector/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details (Node.js version, OS)

### Suggesting Features

1. Check existing issues for similar suggestions
2. Create a new issue with:
   - Clear description of the feature
   - Use case and benefits
   - Possible implementation approach

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make your changes
4. Run tests: `npm test`
5. Run linting: `npm run lint`
6. Commit with conventional commits: `git commit -m "feat: add new feature"`
7. Push to your fork: `git push origin feature/my-feature`
8. Open a Pull Request

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/iranian-bank-detector.git
cd iranian-bank-detector

# Install dependencies
npm install

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Build
npm run build

# Lint
npm run lint
```

## Coding Standards

- Use TypeScript for all source files
- Follow existing code style
- Write tests for new features
- Maintain 90%+ code coverage
- Use meaningful variable and function names
- Add JSDoc comments for public APIs

## Commit Messages

We use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `test:` Test changes
- `refactor:` Code refactoring
- `chore:` Maintenance tasks

## Adding New Banks

To add a new Iranian bank:

1. Add bank data to `src/banks.ts`:
   ```typescript
   Object.freeze({
     cardPrefix: 123456,
     bankName: 'bank_name',
     bankTitle: 'نام بانک',
     bankLogo: '/images/BankLogo/bank_name.svg',
     color: '#hexcolor'
   }),
   ```

2. Add the bank logo SVG to `BankLogo/` directory

3. Update tests if needed

4. Update documentation

## Questions?

Feel free to open an issue for any questions or concerns.

Thank you for contributing! 🙏
