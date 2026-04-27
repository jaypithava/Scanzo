# 🤝 Contributing to Scanzo

Thank you for your interest in contributing to Scanzo! This document provides guidelines and instructions for contributing.

## Table of Contents
1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Coding Standards](#coding-standards)
5. [Commit Guidelines](#commit-guidelines)
6. [Pull Request Process](#pull-request-process)
7. [Bug Reports](#bug-reports)
8. [Feature Requests](#feature-requests)

## Code of Conduct

### Our Pledge
We are committed to providing a welcoming and inspiring community for all.

### Our Standards
- Be respectful and inclusive
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

### Prerequisites
- Node.js 18+
- React Native development environment
- Git

### Setup
```bash
# Fork and clone the repository
git clone https://github.com/your-username/scanzo.git
cd scanzo

# Install dependencies
npm install
cd ios && pod install && cd ..

# Create a branch
git checkout -b feature/your-feature-name
```

## Development Workflow

### 1. Create a Branch
```bash
git checkout -b type/description
```

Branch types:
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation changes
- `refactor/` - Code refactoring
- `test/` - Adding tests
- `chore/` - Maintenance tasks

### 2. Make Changes
- Write clean, readable code
- Follow existing code style
- Add comments for complex logic
- Update documentation if needed

### 3. Test Your Changes
```bash
# Run tests
npm test

# Run linter
npm run lint

# Type check
npm run type-check

# Test on iOS
npm run ios

# Test on Android
npm run android
```

### 4. Commit Your Changes
```bash
git add .
git commit -m "type: description"
```

### 5. Push and Create PR
```bash
git push origin your-branch-name
```

Then create a Pull Request on GitHub.

## Coding Standards

### TypeScript
- Use TypeScript for all new code
- Define interfaces for all data structures
- Avoid `any` type
- Use strict mode

```typescript
// Good
interface User {
  id: string;
  name: string;
  email: string;
}

const user: User = {
  id: '1',
  name: 'John',
  email: 'john@example.com',
};

// Bad
const user: any = {
  id: '1',
  name: 'John',
};
```

### React Native Components
- Use functional components with hooks
- Extract reusable logic into custom hooks
- Keep components small and focused
- Use proper prop types

```typescript
// Good
interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  disabled = false,
}) => {
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled}>
      <Text>{title}</Text>
    </TouchableOpacity>
  );
};

// Bad
export const Button = (props: any) => {
  return <TouchableOpacity onPress={props.onPress}>...</TouchableOpacity>;
};
```

### Naming Conventions
- **Components:** PascalCase (`Button`, `MenuItemCard`)
- **Files:** Match component name (`Button.tsx`)
- **Functions:** camelCase (`handlePress`, `fetchData`)
- **Constants:** UPPER_SNAKE_CASE (`API_URL`, `MAX_ITEMS`)
- **Interfaces:** PascalCase (`User`, `MenuItem`)

### File Structure
```typescript
// 1. Imports
import React from 'react';
import { View, Text } from 'react-native';

// 2. Types/Interfaces
interface Props {
  title: string;
}

// 3. Component
export const Component: React.FC<Props> = ({ title }) => {
  // 4. Hooks
  const [state, setState] = useState();

  // 5. Functions
  const handlePress = () => {};

  // 6. Render
  return <View>...</View>;
};

// 7. Styles
const styles = StyleSheet.create({});
```

### Comments
```typescript
/**
 * Calculates the total price including tax
 * @param subtotal - Cart subtotal
 * @param taxRate - Tax rate (0-1)
 * @returns Total price
 */
function calculateTotal(subtotal: number, taxRate: number): number {
  return subtotal + subtotal * taxRate;
}
```

## Commit Guidelines

### Commit Message Format
```
type(scope): subject

body

footer
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

### Examples
```bash
# Good
feat(cart): add quantity selector to cart items
fix(auth): resolve login token expiration issue
docs(readme): update installation instructions

# Bad
update stuff
fixed bug
changes
```

### Commit Message Rules
- Use present tense ("add feature" not "added feature")
- Use imperative mood ("move cursor to..." not "moves cursor to...")
- First line should be 50 characters or less
- Reference issues and pull requests when relevant

## Pull Request Process

### Before Submitting
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] All tests pass
- [ ] No console errors or warnings
- [ ] Tested on iOS and Android

### PR Title Format
```
type(scope): description
```

Example: `feat(menu): add search functionality`

### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How to test these changes

## Screenshots
If applicable

## Checklist
- [ ] Code follows style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] All tests pass
```

### Review Process
1. Submit PR
2. Automated checks run
3. Code review by maintainers
4. Address feedback
5. Approval and merge

## Bug Reports

### Before Submitting
- Check existing issues
- Try latest version
- Collect relevant information

### Bug Report Template
```markdown
**Describe the bug**
Clear description of the bug

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What should happen

**Screenshots**
If applicable

**Environment:**
- Device: [e.g. iPhone 12]
- OS: [e.g. iOS 15.0]
- App Version: [e.g. 1.0.0]

**Additional context**
Any other relevant information
```

## Feature Requests

### Feature Request Template
```markdown
**Is your feature request related to a problem?**
Clear description of the problem

**Describe the solution you'd like**
Clear description of desired solution

**Describe alternatives you've considered**
Alternative solutions or features

**Additional context**
Mockups, examples, etc.
```

## Code Review Guidelines

### For Authors
- Keep PRs small and focused
- Respond to feedback promptly
- Be open to suggestions
- Update PR based on feedback

### For Reviewers
- Be respectful and constructive
- Explain reasoning for suggestions
- Approve when ready
- Request changes if needed

## Testing Guidelines

### Unit Tests
```typescript
describe('calculateTotal', () => {
  it('should calculate total with tax', () => {
    const result = calculateTotal(100, 0.08);
    expect(result).toBe(108);
  });

  it('should handle zero subtotal', () => {
    const result = calculateTotal(0, 0.08);
    expect(result).toBe(0);
  });
});
```

### Component Tests
```typescript
describe('Button', () => {
  it('should render correctly', () => {
    const { getByText } = render(<Button title="Click me" onPress={() => {}} />);
    expect(getByText('Click me')).toBeTruthy();
  });

  it('should call onPress when clicked', () => {
    const onPress = jest.fn();
    const { getByText } = render(<Button title="Click me" onPress={onPress} />);
    fireEvent.press(getByText('Click me'));
    expect(onPress).toHaveBeenCalled();
  });
});
```

## Documentation

### Code Documentation
- Add JSDoc comments for functions
- Document complex logic
- Keep comments up to date

### README Updates
- Update when adding features
- Keep examples current
- Add screenshots for UI changes

## Questions?

- 📧 Email: dev@scanzo.com
- 💬 Discord: https://discord.gg/scanzo
- 📚 Docs: https://docs.scanzo.com

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

**Thank you for contributing to Scanzo! 🎉**
