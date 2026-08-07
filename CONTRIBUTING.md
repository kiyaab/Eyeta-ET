# Contributing to ዕይታ-ET Braille Translator

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Install dependencies: `npm install`
5. Start development server: `npm run dev`

## Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow the existing code style and formatting
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Component Structure

- Place reusable components in `src/components/ui/`
- Place page-specific components in `src/pages/`
- Use functional components with hooks
- Implement proper TypeScript types

### Accessibility

- Always include ARIA labels
- Ensure keyboard navigation works
- Test with screen readers
- Maintain proper focus management
- Support RTL languages

### Internationalization

- All user-facing text should use i18next
- Add translations for all supported languages
- Use translation keys, not hardcoded text

### Testing

- Test your changes in multiple browsers
- Test with different screen sizes
- Test accessibility features
- Test with different languages

## Submitting Changes

1. Commit your changes: `git commit -m "Add feature: description"`
2. Push to your fork: `git push origin feature/your-feature-name`
3. Create a Pull Request on GitHub
4. Provide a clear description of your changes

## Adding New Languages

1. Create translation file in `src/i18n/locales/`
2. Add Braille mappings in `src/services/braille.ts`
3. Update language selectors
4. Test RTL support if applicable

## Questions?

Open an issue on GitHub for any questions or clarifications.





