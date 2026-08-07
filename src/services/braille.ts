import type { Language, BrailleMapping } from '@/types'

// Braille cell patterns (6-dot Braille)
// Each pattern represents a 2x3 grid of dots
// Format: binary representation where 1 = dot, 0 = no dot
// Positions: 1 4
//            2 5
//            3 6

const BRAILLE_PATTERNS: Record<string, string> = {
  // English
  'a': '100000', 'b': '110000', 'c': '100100', 'd': '100110',
  'e': '100010', 'f': '110100', 'g': '110110', 'h': '110010',
  'i': '010100', 'j': '010110', 'k': '101000', 'l': '111000',
  'm': '101100', 'n': '101110', 'o': '101010', 'p': '111100',
  'q': '111110', 'r': '111010', 's': '011100', 't': '011110',
  'u': '101001', 'v': '111001', 'w': '010111', 'x': '101101',
  'y': '101111', 'z': '101011',
  // Numbers
  '1': '100000', '2': '110000', '3': '100100', '4': '100110',
  '5': '100010', '6': '110100', '7': '110110', '8': '110010',
  '9': '010100', '0': '010110',
  // Punctuation
  '.': '010011', ',': '010000', ';': '011000', ':': '010010',
  '!': '011010', '?': '011001', '-': '001001', '(': '011011',
  ')': '011011', '/': '001100', ' ': '000000',
}

// Amharic Braille mappings (Ethiopian Braille)
const AMHARIC_BRAILLE: Record<string, string> = {
  'ሀ': '100000', 'ለ': '110000', 'ሐ': '100100', 'መ': '100110',
  'ሠ': '100010', 'ረ': '110100', 'ሰ': '110110', 'ሸ': '110010',
  'ቀ': '010100', 'በ': '010110', 'ተ': '101000', 'ቸ': '111000',
  'ኀ': '101100', 'ነ': '101110', 'አ': '101010', 'ከ': '111100',
  'ኸ': '111110', 'ወ': '111010', 'ዐ': '011100', 'ዘ': '011110',
  'ዠ': '101001', 'የ': '111001', 'ደ': '010111', 'ጀ': '101101',
  'ገ': '101111', 'ጠ': '101011', 'ጨ': '110001', 'ጰ': '111101',
  'ጸ': '011101', 'ፀ': '011111', 'ፈ': '011110', 'ፐ': '111011',
}

// Arabic Braille mappings
const ARABIC_BRAILLE: Record<string, string> = {
  'ا': '100000', 'ب': '110000', 'ت': '100100', 'ث': '100110',
  'ج': '100010', 'ح': '110100', 'خ': '110110', 'د': '110010',
  'ذ': '010100', 'ر': '010110', 'ز': '101000', 'س': '111000',
  'ش': '101100', 'ص': '101110', 'ض': '101010', 'ط': '111100',
  'ظ': '111110', 'ع': '111010', 'غ': '011100', 'ف': '011110',
  'ق': '101001', 'ك': '111001', 'ل': '010111', 'م': '101101',
  'ن': '101111', 'ه': '101011', 'و': '110001', 'ي': '111101',
}

// Reverse mappings for Braille to Text
const BRAILLE_TO_TEXT: Record<string, string> = {}
Object.entries(BRAILLE_PATTERNS).forEach(([char, pattern]) => {
  BRAILLE_TO_TEXT[pattern] = char
})
Object.entries(AMHARIC_BRAILLE).forEach(([char, pattern]) => {
  BRAILLE_TO_TEXT[pattern] = char
})
Object.entries(ARABIC_BRAILLE).forEach(([char, pattern]) => {
  BRAILLE_TO_TEXT[pattern] = char
})

// Oromo Braille mappings (similar to English for now, can be expanded)
const OROMO_BRAILLE: Record<string, string> = {
  ...BRAILLE_PATTERNS,
  // Add Oromo-specific characters as needed
}

// Tigrinya Braille mappings
const TIGRINYA_BRAILLE: Record<string, string> = {
  ...BRAILLE_PATTERNS,
  // Add Tigrinya-specific characters as needed
}

// Somali Braille mappings
const SOMALI_BRAILLE: Record<string, string> = {
  ...BRAILLE_PATTERNS,
  // Add Somali-specific characters as needed
}

// Afar Braille mappings
const AFAR_BRAILLE: Record<string, string> = {
  ...BRAILLE_PATTERNS,
  // Add Afar-specific characters as needed
}

export class BrailleTranslator {
  private languageMappings: Map<Language, Record<string, string>>

  constructor() {
    this.languageMappings = new Map()
    this.languageMappings.set('en', BRAILLE_PATTERNS)
    this.languageMappings.set('am', AMHARIC_BRAILLE)
    this.languageMappings.set('ar', ARABIC_BRAILLE)
    this.languageMappings.set('om', OROMO_BRAILLE)
    this.languageMappings.set('ti', TIGRINYA_BRAILLE)
    this.languageMappings.set('so', SOMALI_BRAILLE)
    this.languageMappings.set('aa', AFAR_BRAILLE)
  }

  textToBraille(text: string, language: Language = 'en'): string {
    // Get the appropriate mapping for the language
    const mapping = this.languageMappings.get(language) || BRAILLE_PATTERNS
    
    // Convert to lowercase for matching, but preserve original for display if needed
    const lowerText = text.toLowerCase()
    let braille = ''

    for (const char of lowerText) {
      // Check if character exists in mapping
      if (mapping[char]) {
        braille += this.patternToBrailleDots(mapping[char]) + ' '
      } else if (char === '\n') {
        braille += '\n'
      } else if (char === ' ') {
        braille += ' ' // Space between words
      } else {
        // Character not found in mapping - try to find it in English mapping as fallback
        // This handles cases where sign language produces English letters but source language is different
        const englishMapping = this.languageMappings.get('en') || BRAILLE_PATTERNS
        if (englishMapping[char]) {
          braille += this.patternToBrailleDots(englishMapping[char]) + ' '
        } else {
          // Unknown character - keep as is
          braille += char + ' '
        }
      }
    }

    return braille.trim()
  }

  brailleToText(braille: string): string {
    const cells = braille.split(/\s+/)
    let text = ''

    for (const cell of cells) {
      const pattern = this.brailleDotsToPattern(cell)
      if (BRAILLE_TO_TEXT[pattern]) {
        text += BRAILLE_TO_TEXT[pattern]
      } else {
        text += cell
      }
    }

    return text
  }

  private patternToBrailleDots(pattern: string): string {
    // Convert binary pattern to Unicode Braille characters
    // Unicode Braille range: U+2800 to U+28FF
    const base = 0x2800
    let value = 0

    if (pattern[0] === '1') value += 1   // dot 1
    if (pattern[1] === '1') value += 2   // dot 2
    if (pattern[2] === '1') value += 4   // dot 3
    if (pattern[3] === '1') value += 8    // dot 4
    if (pattern[4] === '1') value += 16  // dot 5
    if (pattern[5] === '1') value += 32   // dot 6

    return String.fromCharCode(base + value)
  }

  private brailleDotsToPattern(brailleChar: string): string {
    if (brailleChar.length === 0) return '000000'
    
    const code = brailleChar.charCodeAt(0)
    if (code < 0x2800 || code > 0x28FF) return '000000'
    
    const value = code - 0x2800
    const pattern = [
      (value & 1) ? '1' : '0',      // dot 1
      (value & 2) ? '1' : '0',      // dot 2
      (value & 4) ? '1' : '0',      // dot 3
      (value & 8) ? '1' : '0',      // dot 4
      (value & 16) ? '1' : '0',     // dot 5
      (value & 32) ? '1' : '0',     // dot 6
    ].join('')
    
    return pattern
  }

  addLanguageMapping(language: Language, mappings: Record<string, string>): void {
    this.languageMappings.set(language, mappings)
  }

  getLanguageMapping(language: Language): Record<string, string> {
    return this.languageMappings.get(language) || {}
  }
}

export const brailleTranslator = new BrailleTranslator()

