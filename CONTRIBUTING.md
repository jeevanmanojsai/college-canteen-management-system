# Contributing to College Food Delivery System

Thank you for your interest in contributing! Here are the guidelines to help you get started.

## How to Contribute

### 1. Fork and Clone
```bash
git clone https://github.com/yourusername/college-food-delivery.git
cd college-food-delivery
```

### 2. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

Use descriptive branch names:
- `feature/add-payment-system`
- `fix/login-bug`
- `docs/update-readme`

### 3. Make Your Changes

Follow these guidelines:
- Write clean, readable code
- Add comments for complex logic
- Test your changes locally
- Follow the existing code style

### 4. Commit Your Changes
```bash
git add .
git commit -m "Brief description of changes"
```

Commit message guidelines:
- Use present tense ("Add feature" not "Added feature")
- Be descriptive but concise
- Reference issue numbers if applicable (#123)

### 5. Push and Create Pull Request
```bash
git push origin feature/your-feature-name
```

Create a Pull Request on GitHub with:
- Clear title and description
- Reference to related issues
- Screenshots if UI changes
- Test results

## Code Style Guidelines

### JavaScript/React
- Use ES6+ syntax
- Use semicolons
- Use 2-space indentation
- Use meaningful variable names
- Comment complex functions

Example:
```javascript
// Good
const getUserOrders = async (userId) => {
  try {
    const response = await axios.get(`/api/orders/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching orders:', error);
  }
};

// Bad
const getOrders = async (id) => {
  const r = await axios.get(`/api/orders/${id}`);
  return r.data;
};
```

### CSS/Tailwind
- Use Tailwind classes when possible
- Organize classes logically
- Use responsive prefixes (sm:, md:, lg:)
- Avoid inline styles

## Testing

Before submitting a PR:
1. Test your changes locally
2. Check for console errors
3. Test on different browsers if UI changes
4. Verify backend API calls work correctly

## Issues and Bugs

Found a bug? Please:
1. Check existing issues first
2. Provide detailed description
3. Include steps to reproduce
4. Add screenshots if applicable
5. Mention your environment (OS, browser, Node version)

## Feature Requests

Have an idea? Please:
1. Search existing issues/discussions
2. Provide clear use case
3. Explain benefits
4. Include mockups or examples

## Development Setup

```bash
# Install dependencies
npm install

# Start backend
cd server && npm start

# In another terminal, start frontend
cd client && npm run dev

# Run tests (when available)
npm test
```

## Pull Request Process

1. Ensure your code follows the style guide
2. Update documentation if needed
3. Add comments explaining changes
4. Wait for code review
5. Make requested changes
6. Merge once approved

## Code Review

- Be respectful and constructive
- Provide specific feedback
- Suggest improvements
- Acknowledge efforts

## Questions?

- Open a discussion in GitHub Discussions
- Check existing documentation
- Contact maintainers

## License

By contributing, you agree your code will be licensed under MIT License.

---

Thank you for making College Food Delivery System better! 🎉
