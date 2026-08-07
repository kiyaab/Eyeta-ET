# ዕይታ-ET Braille Translator

A world-class, multi-language Braille translation platform built with React, TypeScript, and Vite.

## Features

### Core Translation Capabilities
- **Text-to-Braille**: Convert text in multiple languages to Braille
- **Braille-to-Text**: Convert Braille back to readable text
- **Voice-to-Braille**: Speech input converted to Braille
- **Speech-to-Text**: Voice transcription
- **Image-to-Braille**: OCR images and convert to Braille
- **File Translation**: Support for PDF, DOCX, TXT, and image files

### Multi-Language Support
- English
- Amharic (አማርኛ)
- Afaan Oromo (Oromoo)
- Tigrinya (ትግርኛ)
- Afar
- Somali (Soomaali)
- Arabic (العربية)
- Extensible to any language

### Translation Workspace
- Real-time translation with live preview
- Smart suggestions
- Multi-language auto-detection
- Copy and download functionality
- Export formats: BRF, PDF, TXT, Emboss-ready
- Batch file processing
- Drag-and-drop file support

### Braille Learning Academy
- Interactive lessons with animations
- Language-specific Braille alphabets
- Numbers, punctuation, and contractions
- Quizzes and assessments
- Badges and achievements
- Progress tracking
- Lesson analytics
- Gamified learning paths

### User Dashboard
- Translation history
- Bookmarks
- Saved translations
- Learning statistics
- Certificates
- Personal settings

### Admin Dashboard
- Language manager
- Braille rules editor
- Lesson builder
- Quiz creator
- File analyzer
- User management
- Analytics charts
- System logs

### Accessibility Features
- Full keyboard navigation
- ARIA support
- Screen reader ready
- Large text mode
- RTL support for Arabic and other RTL languages
- Dark/light theme with auto-detection
- Theme customizer
- High contrast support

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Routing**: React Router
- **Internationalization**: i18next
- **File Processing**: 
  - PDF.js for PDFs
  - Mammoth for DOCX
  - Tesseract.js for OCR
- **Export**: jsPDF, FileSaver

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd fishha
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/           # Basic UI components (Button, Input, Card, etc.)
│   └── layout/       # Layout components (Navbar, Sidebar)
├── pages/            # Page components
│   ├── Home.tsx
│   ├── Translate.tsx
│   ├── Academy.tsx
│   ├── Dashboard.tsx
│   ├── Admin.tsx
│   └── Settings.tsx
├── services/         # Business logic and API services
│   ├── braille.ts    # Braille translation engine
│   ├── fileProcessor.ts
│   ├── export.ts
│   └── api.ts        # Mock API service
├── store/            # State management
│   └── useStore.ts   # Zustand store
├── types/            # TypeScript type definitions
├── i18n/             # Internationalization
│   ├── config.ts
│   └── locales/      # Translation files
└── lib/              # Utility functions
```

## Usage

### Translation

1. Navigate to the Translate page
2. Select a translation mode (Text-to-Braille, Braille-to-Text, etc.)
3. Choose source and target languages
4. Enter text or upload a file
5. Click "Translate" to see the result
6. Copy or download the translation

### Learning

1. Go to the Academy page
2. Browse available lessons by language
3. Start a lesson and follow the interactive content
4. Take quizzes to test your knowledge
5. Track your progress and earn badges

### Settings

1. Access Settings from the navigation
2. Customize theme (light/dark/auto)
3. Select interface language
4. Enable accessibility features
5. Configure RTL support if needed

## Development

### Adding a New Language

1. Add translation files in `src/i18n/locales/`
2. Update `src/i18n/config.ts` to include the new language
3. Add Braille mappings in `src/services/braille.ts`
4. Update language selector components

### Adding Braille Mappings

Edit `src/services/braille.ts` and add mappings to the appropriate language object:

```typescript
const NEW_LANGUAGE_BRAILLE: Record<string, string> = {
  'character': 'braille_pattern',
  // ...
}
```

### Customizing Themes

Themes are managed through Tailwind CSS. Edit `tailwind.config.js` to customize colors and styling.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License

## Acknowledgments

- Braille patterns based on Unicode Braille standard (U+2800-U+28FF)
- Language-specific Braille mappings follow international standards
- Accessibility features follow WCAG 2.1 guidelines

## Support

For issues, questions, or contributions, please open an issue on the repository.





