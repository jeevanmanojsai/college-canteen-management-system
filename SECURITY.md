# Security Policy

## Reporting a Vulnerability

We take the security of our project seriously. If you think you have found a security vulnerability, please email us at **security@example.com** instead of using the issue tracker.

### Guidelines for Reporting

Please include the following information in your report:

1. **Description** - A clear description of the vulnerability
2. **Location** - Which file(s) or component(s) are affected
3. **Steps to reproduce** - How to reproduce the vulnerability
4. **Impact** - What could be the impact if exploited
5. **PoC (Proof of Concept)** - If available, provide a proof of concept
6. **Suggested fix** - If you have a fix, please share it

### Response Timeline

- We will acknowledge receipt of your report within **24 hours**
- We will begin investigating the issue immediately
- We will keep you updated on the progress
- We will notify you when a fix has been released

## Security Measures

We are committed to maintaining the security of this project:

1. **Dependencies Security** - We regularly update dependencies and scan for known vulnerabilities
2. **Code Review** - All code changes are reviewed before merging
3. **Environment Variables** - Sensitive data should never be committed
4. **Authentication** - Uses JWT for secure authentication
5. **Data Protection** - Passwords are hashed before storage

## Best Practices for Users

### For Deployment

- Always use strong JWT secrets
- Enable HTTPS in production
- Keep dependencies updated
- Use environment variables for sensitive data
- Implement rate limiting on API endpoints
- Add CORS configuration appropriately
- Use MongoDB authentication

### For Development

- Never commit `.env` files
- Use `.env.example` as a template
- Keep your credentials secured
- Run regular dependency audits: `npm audit`
- Use HTTPS for API calls in production

## Security Scripts

Check for vulnerabilities in dependencies:

```bash
# Server
cd server
npm audit

# Client
cd client
npm audit
```

Fix vulnerabilities:

```bash
npm audit fix
```

## Contact

For security concerns, please reach out to:
- Email: **security@example.com**
- GitHub Security Advisory: [Report](https://github.com/yourusername/college-food-delivery/security/advisories)

---

Thank you for helping us keep our project secure!
