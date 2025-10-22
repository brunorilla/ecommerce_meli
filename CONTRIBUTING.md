# Contributing to Mercado Libre E-Commerce

Thank you for your interest in contributing to this project! This document provides guidelines and instructions for contributing.

## Code of Conduct

Please be respectful and constructive in all interactions. We're all here to learn and improve.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/ecommerce_meli.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Run tests to ensure everything works
6. Commit your changes
7. Push to your fork
8. Open a Pull Request

## Development Setup

### Prerequisites

- Node.js 20 or higher
- Yarn package manager
- Docker (optional, for containerized development)

### Installation

```sh
# Install all dependencies
yarn install

# Copy environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Run in development mode
yarn dev
```

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Enable strict mode
- Avoid `any` types when possible
- Document complex functions with JSDoc comments

### Code Style

- Follow existing code formatting
- Use meaningful variable and function names
- Keep functions small and focused
- Write self-documenting code

### Testing

- Write tests for new features
- Maintain or improve code coverage
- Run tests before committing: `yarn test`

### Backend Guidelines

- Use the error handling middleware
- Log using Winston logger (not console.log)
- Validate all inputs with express-validator
- Follow REST API conventions
- Keep routes, controllers, and services separate

### Frontend Guidelines

- Use functional components with hooks
- Manage state with Redux Toolkit
- Implement loading states with skeletons
- Handle errors with ErrorBoundary
- Keep components small and reusable
- Use i18n for all user-facing text

## Git Workflow

### Branch Naming

- `feature/description` - New features
- `fix/description` - Bug fixes
- `refactor/description` - Code refactoring
- `docs/description` - Documentation updates
- `test/description` - Test additions or fixes

### Commit Messages

Follow conventional commits format:

```
type(scope): subject

body (optional)

footer (optional)
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Test changes
- `chore`: Build process or auxiliary tool changes

Examples:
```
feat(backend): add rate limiting middleware
fix(frontend): resolve search debounce issue
docs(readme): update installation instructions
```

## Pull Request Process

1. **Update Documentation**: Ensure README and other docs reflect your changes
2. **Run Tests**: All tests must pass
3. **Code Review**: Wait for maintainer review
4. **Address Feedback**: Make requested changes promptly
5. **Squash Commits**: If requested, squash commits before merge

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] New tests added (if applicable)
- [ ] Manual testing completed

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
```

## Testing Guidelines

### Backend Tests

```sh
cd backend
yarn test
```

- Use Jest for unit tests
- Mock external dependencies
- Test error cases
- Test validation logic

### Frontend Tests

```sh
cd frontend
yarn test
```

- Use Vitest and React Testing Library
- Test user interactions
- Test error states
- Test loading states

## Docker Development

```sh
# Build and run with Docker
docker-compose up --build

# Stop containers
docker-compose down
```

## Continuous Integration

Our CI pipeline runs on every push and pull request:

1. Linting checks
2. Unit tests (backend)
3. Unit tests (frontend)
4. Build verification
5. Docker image builds (main branch only)

Ensure all CI checks pass before requesting review.

## Reporting Issues

When reporting bugs, please include:

1. **Description**: Clear description of the issue
2. **Steps to Reproduce**: Detailed steps to reproduce the bug
3. **Expected Behavior**: What you expected to happen
4. **Actual Behavior**: What actually happened
5. **Environment**: OS, Node version, browser (if applicable)
6. **Screenshots**: If applicable
7. **Logs**: Relevant error logs

## Feature Requests

When suggesting features:

1. **Use Case**: Explain why this feature is needed
2. **Proposed Solution**: How you think it should work
3. **Alternatives**: Other solutions you've considered
4. **Additional Context**: Any other relevant information

## Questions?

If you have questions, please open an issue with the `question` label.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🎉
