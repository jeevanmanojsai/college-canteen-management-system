# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- New features that are in development

### Changed
- Changes in existing functionality

### Deprecated
- Features that will be removed in upcoming releases

### Removed
- Features that have been removed

### Fixed
- Bug fixes

### Security
- Security patches and improvements

## [1.0.0] - 2026-04-10

### Added
- Initial release of College Food Delivery System
- User authentication system with JWT
- Role-based access control (Student/Admin)
- Student menu browsing functionality
- Order placement and management
- Admin dashboard for menu management
- Order status tracking
- User registration and login
- Database models for User, FoodItem, and Order
- RESTful API endpoints for all CRUD operations
- React frontend with Vite
- Express.js backend with MongoDB
- Tailwind CSS for styling
- Environment configuration support

### Security
- JWT-based authentication
- Password hashing using bcrypt
- Environment variable management
- API middleware for authentication

---

## How to Contribute

When creating a PR or release, please update this CHANGELOG following the format above.

### Version Format
- **MAJOR.MINOR.PATCH**
- MAJOR: Breaking changes
- MINOR: New features (backward compatible)
- PATCH: Bug fixes and improvements

### Release Steps
1. Update version in `package.json` files
2. Update CHANGELOG with all changes
3. Create a git tag: `git tag v1.0.0`
4. Push changes and tag: `git push origin main --tags`
5. Create GitHub Release with changelog content

---

**Last Updated:** April 2026
