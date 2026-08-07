# Quick Start Guide

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:3000`

## First Steps

### 1. Try Translation
- Go to the **Translate** page
- Select "Text to Braille" mode
- Enter some text (e.g., "Hello World")
- Choose your language
- Click "Translate"
- View the Braille output

### 2. Explore Learning
- Visit the **Academy** page
- Browse available lessons
- Start with "Introduction to Braille"
- Complete lessons to earn badges

### 3. Customize Settings
- Click the Settings icon in the navbar
- Change theme (Light/Dark/Auto)
- Select your preferred language
- Enable accessibility features

## Key Features to Try

### File Translation
1. Go to Translate page
2. Select "File Translation" mode
3. Drag and drop a PDF, DOCX, TXT, or image file
4. Wait for processing
5. View the translated Braille output

### Export Options
- After translating, use the export buttons:
  - **BRF**: Braille Ready Format
  - **PDF**: PDF document
  - **TXT**: Plain text file
  - **Emboss**: Emboss-ready format

### Multi-Language Support
- Switch languages using the language selector
- Try translating text in different languages
- Notice RTL support for Arabic

### Accessibility
- Test keyboard navigation (Tab, Enter, Arrow keys)
- Enable screen reader mode in Settings
- Try large text mode
- Test with different themes

## Development

### Project Structure
- `src/pages/` - Main page components
- `src/components/` - Reusable UI components
- `src/services/` - Business logic and API services
- `src/store/` - State management
- `src/i18n/` - Internationalization files

### Adding Features
- See `CONTRIBUTING.md` for guidelines
- Follow existing code patterns
- Add translations for all languages
- Test accessibility features

## Troubleshooting

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version (requires 18+)

### Translation Not Working
- Check browser console for errors
- Verify language mappings exist in `src/services/braille.ts`

### Styling Issues
- Ensure Tailwind CSS is properly configured
- Check `tailwind.config.js` for custom settings

## Next Steps

- Read the full `README.md` for detailed documentation
- Check `CONTRIBUTING.md` to contribute
- Explore the codebase to understand the architecture
- Customize themes and add new languages

## Support

For issues or questions:
- Open an issue on GitHub
- Check existing documentation
- Review code comments

Happy translating! 🎉





