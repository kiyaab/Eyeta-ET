import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrailleCell } from '@/components/learning/BrailleCell'
import { brailleTranslator } from '@/services/braille'
import { ArrowLeft, ArrowRight, Play, Volume2, CheckCircle, BookOpen } from 'lucide-react'
import type { Language } from '@/types'

interface AlphabetData {
  language: Language
  name: string
  nativeName: string
  letters: Array<{
    char: string
    name: string
    braille: string
    pattern: string
    example?: string
  }>
}

const AlphabetLearning: React.FC = () => {
  const { lang } = useParams<{ lang: string }>()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [learnedLetters, setLearnedLetters] = useState<Set<string>>(new Set())
  const [viewMode, setViewMode] = useState<'grid' | 'slide'>('grid')

  // Alphabet data for all languages
  const alphabets: Record<string, AlphabetData> = {
    en: {
      language: 'en',
      name: 'English',
      nativeName: 'English',
      letters: 'abcdefghijklmnopqrstuvwxyz'.split('').map((char) => {
        const mapping = brailleTranslator.getLanguageMapping('en')
        const pattern = mapping[char] || '000000'
        return {
          char: char.toUpperCase(),
          name: `Letter ${char.toUpperCase()}`,
          braille: brailleTranslator.textToBraille(char, 'en'),
          pattern,
          example: char === 'a' ? 'apple' : char === 'b' ? 'book' : char === 'c' ? 'cat' : undefined,
        }
      }),
    },
    am: {
      language: 'am',
      name: 'Amharic',
      nativeName: 'አማርኛ',
      letters: [
        { char: 'ሀ', name: 'Ha', pattern: '100000' },
        { char: 'ለ', name: 'Le', pattern: '110000' },
        { char: 'ሐ', name: 'He', pattern: '100100' },
        { char: 'መ', name: 'Me', pattern: '100110' },
        { char: 'ሠ', name: 'Se', pattern: '100010' },
        { char: 'ረ', name: 'Re', pattern: '110100' },
        { char: 'ሰ', name: 'Se', pattern: '110110' },
        { char: 'ሸ', name: 'She', pattern: '110010' },
        { char: 'ቀ', name: 'Qe', pattern: '010100' },
        { char: 'በ', name: 'Be', pattern: '010110' },
        { char: 'ተ', name: 'Te', pattern: '101000' },
        { char: 'ቸ', name: 'Che', pattern: '111000' },
        { char: 'ኀ', name: 'He', pattern: '101100' },
        { char: 'ነ', name: 'Ne', pattern: '101110' },
        { char: 'አ', name: 'A', pattern: '101010' },
        { char: 'ከ', name: 'Ke', pattern: '111100' },
        { char: 'ኸ', name: 'Khe', pattern: '111110' },
        { char: 'ወ', name: 'We', pattern: '111010' },
        { char: 'ዐ', name: 'A', pattern: '011100' },
        { char: 'ዘ', name: 'Ze', pattern: '011110' },
        { char: 'ዠ', name: 'Zhe', pattern: '101001' },
        { char: 'የ', name: 'Ye', pattern: '111001' },
        { char: 'ደ', name: 'De', pattern: '010111' },
        { char: 'ጀ', name: 'Je', pattern: '101101' },
        { char: 'ገ', name: 'Ge', pattern: '101111' },
        { char: 'ጠ', name: 'Te', pattern: '101011' },
        { char: 'ጨ', name: 'Che', pattern: '110001' },
        { char: 'ጰ', name: 'Pe', pattern: '111101' },
        { char: 'ጸ', name: 'Tse', pattern: '011101' },
        { char: 'ፀ', name: 'Tse', pattern: '011111' },
        { char: 'ፈ', name: 'Fe', pattern: '011110' },
        { char: 'ፐ', name: 'Pe', pattern: '111011' },
      ].map((letter) => ({
        ...letter,
        braille: brailleTranslator.textToBraille(letter.char, 'am'),
      })),
    },
    ar: {
      language: 'ar',
      name: 'Arabic',
      nativeName: 'العربية',
      letters: [
        { char: 'ا', name: 'Alif', pattern: '100000' },
        { char: 'ب', name: 'Ba', pattern: '110000' },
        { char: 'ت', name: 'Ta', pattern: '100100' },
        { char: 'ث', name: 'Tha', pattern: '100110' },
        { char: 'ج', name: 'Jim', pattern: '100010' },
        { char: 'ح', name: 'Ha', pattern: '110100' },
        { char: 'خ', name: 'Kha', pattern: '110110' },
        { char: 'د', name: 'Dal', pattern: '110010' },
        { char: 'ذ', name: 'Dhal', pattern: '010100' },
        { char: 'ر', name: 'Ra', pattern: '010110' },
        { char: 'ز', name: 'Zay', pattern: '101000' },
        { char: 'س', name: 'Sin', pattern: '111000' },
        { char: 'ش', name: 'Shin', pattern: '101100' },
        { char: 'ص', name: 'Sad', pattern: '101110' },
        { char: 'ض', name: 'Dad', pattern: '101010' },
        { char: 'ط', name: 'Ta', pattern: '111100' },
        { char: 'ظ', name: 'Za', pattern: '111110' },
        { char: 'ع', name: 'Ayn', pattern: '111010' },
        { char: 'غ', name: 'Ghayn', pattern: '011100' },
        { char: 'ف', name: 'Fa', pattern: '011110' },
        { char: 'ق', name: 'Qaf', pattern: '101001' },
        { char: 'ك', name: 'Kaf', pattern: '111001' },
        { char: 'ل', name: 'Lam', pattern: '010111' },
        { char: 'م', name: 'Mim', pattern: '101101' },
        { char: 'ن', name: 'Nun', pattern: '101111' },
        { char: 'ه', name: 'Ha', pattern: '101011' },
        { char: 'و', name: 'Waw', pattern: '110001' },
        { char: 'ي', name: 'Ya', pattern: '111101' },
      ].map((letter) => ({
        ...letter,
        braille: brailleTranslator.textToBraille(letter.char, 'ar'),
      })),
    },
    om: {
      language: 'om',
      name: 'Oromo',
      nativeName: 'Oromoo',
      letters: 'abcdefghijklmnopqrstuvwxyz'.split('').map((char) => {
        const mapping = brailleTranslator.getLanguageMapping('om')
        const pattern = mapping[char] || '000000'
        return {
          char: char.toUpperCase(),
          name: `Letter ${char.toUpperCase()}`,
          braille: brailleTranslator.textToBraille(char, 'om'),
          pattern,
        }
      }),
    },
    ti: {
      language: 'ti',
      name: 'Tigrinya',
      nativeName: 'ትግርኛ',
      letters: [
        { char: 'ሀ', name: 'Ha', pattern: '100000' },
        { char: 'ለ', name: 'Le', pattern: '110000' },
        { char: 'ሐ', name: 'He', pattern: '100100' },
        { char: 'መ', name: 'Me', pattern: '100110' },
        { char: 'ሠ', name: 'Se', pattern: '100010' },
        { char: 'ረ', name: 'Re', pattern: '110100' },
        { char: 'ሰ', name: 'Se', pattern: '110110' },
        { char: 'ሸ', name: 'She', pattern: '110010' },
        { char: 'ቀ', name: 'Qe', pattern: '010100' },
        { char: 'በ', name: 'Be', pattern: '010110' },
        { char: 'ተ', name: 'Te', pattern: '101000' },
        { char: 'ቸ', name: 'Che', pattern: '111000' },
        { char: 'ኀ', name: 'He', pattern: '101100' },
        { char: 'ነ', name: 'Ne', pattern: '101110' },
        { char: 'አ', name: 'A', pattern: '101010' },
        { char: 'ከ', name: 'Ke', pattern: '111100' },
        { char: 'ኸ', name: 'Khe', pattern: '111110' },
        { char: 'ወ', name: 'We', pattern: '111010' },
        { char: 'ዐ', name: 'A', pattern: '011100' },
        { char: 'ዘ', name: 'Ze', pattern: '011110' },
        { char: 'ዠ', name: 'Zhe', pattern: '101001' },
        { char: 'የ', name: 'Ye', pattern: '111001' },
        { char: 'ደ', name: 'De', pattern: '010111' },
        { char: 'ጀ', name: 'Je', pattern: '101101' },
        { char: 'ገ', name: 'Ge', pattern: '101111' },
        { char: 'ጠ', name: 'Te', pattern: '101011' },
        { char: 'ጨ', name: 'Che', pattern: '110001' },
        { char: 'ጰ', name: 'Pe', pattern: '111101' },
        { char: 'ጸ', name: 'Tse', pattern: '011101' },
        { char: 'ፀ', name: 'Tse', pattern: '011111' },
        { char: 'ፈ', name: 'Fe', pattern: '011110' },
        { char: 'ፐ', name: 'Pe', pattern: '111011' },
      ].map((letter) => ({
        ...letter,
        braille: brailleTranslator.textToBraille(letter.char, 'ti'),
      })),
    },
    so: {
      language: 'so',
      name: 'Somali',
      nativeName: 'Soomaali',
      letters: 'abcdefghijklmnopqrstuvwxyz'.split('').map((char) => {
        const mapping = brailleTranslator.getLanguageMapping('so')
        const pattern = mapping[char] || '000000'
        return {
          char: char.toUpperCase(),
          name: `Letter ${char.toUpperCase()}`,
          braille: brailleTranslator.textToBraille(char, 'so'),
          pattern,
        }
      }),
    },
    aa: {
      language: 'aa',
      name: 'Afar',
      nativeName: 'Afar',
      letters: 'abcdefghijklmnopqrstuvwxyz'.split('').map((char) => {
        const mapping = brailleTranslator.getLanguageMapping('aa')
        const pattern = mapping[char] || '000000'
        return {
          char: char.toUpperCase(),
          name: `Letter ${char.toUpperCase()}`,
          braille: brailleTranslator.textToBraille(char, 'aa'),
          pattern,
        }
      }),
    },
  }

  const currentLang = lang || 'en'
  const alphabet = alphabets[currentLang] || alphabets.en
  const currentLetter = alphabet.letters[currentIndex]

  const handleMarkLearned = (char: string) => {
    setLearnedLetters((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(char)) {
        newSet.delete(char)
      } else {
        newSet.add(char)
      }
      return newSet
    })
  }

  const handleNext = () => {
    if (currentIndex < alphabet.letters.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const progress = ((learnedLetters.size / alphabet.letters.length) * 100).toFixed(0)

  if (viewMode === 'grid') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => navigate('/academy')}>
              <ArrowLeft size={18} className="mr-2" />
              {t('alphabet.back', 'Back')}
            </Button>
            <div>
              <h1 className="text-3xl font-bold">{alphabet.nativeName} {t('alphabet.title', 'Alphabet')}</h1>
              <p className="text-gray-600 dark:text-gray-400">{alphabet.name} {t('alphabet.brailleLearning', 'Braille Learning')}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'grid' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              {t('alphabet.grid', 'Grid')}
            </Button>
            <Button
              variant={viewMode === 'slide' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setViewMode('slide')}
            >
              {t('alphabet.slide', 'Slide')}
            </Button>
          </div>
        </div>

        {/* Progress */}
        <Card>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">
              {t('alphabet.progress', 'Progress')}: {learnedLetters.size} / {alphabet.letters.length} {t('alphabet.lettersLearned', 'letters learned')}
            </span>
            <span className="text-sm font-medium">{progress}%</span>
          </div>
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary-600"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </Card>

        {/* Language Selector */}
        <Card>
          <div className="flex flex-wrap gap-2">
            {Object.values(alphabets).map((alph) => (
              <button
                key={alph.language}
                onClick={() => {
                  navigate(`/alphabet/${alph.language}`)
                  setCurrentIndex(0)
                  setLearnedLetters(new Set())
                }}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  currentLang === alph.language
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-primary-400'
                }`}
              >
                {alph.nativeName}
              </button>
            ))}
          </div>
        </Card>

        {/* Alphabet Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {alphabet.letters.map((letter, index) => {
            const isLearned = learnedLetters.has(letter.char)
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.02 }}
              >
                <Card
                  hover
                  className={`cursor-pointer relative ${
                    isLearned ? 'ring-2 ring-green-500' : ''
                  }`}
                  onClick={() => {
                    setCurrentIndex(index)
                    setViewMode('slide')
                  }}
                >
                  {isLearned && (
                    <CheckCircle className="absolute top-2 right-2 text-green-600" size={20} />
                  )}
                  <div className="text-center space-y-3">
                    <div className="text-4xl font-bold">{letter.char}</div>
                    <div className="flex justify-center">
                      <BrailleCell pattern={letter.pattern} size="md" showLabels />
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{letter.name}</div>
                    <div className="text-lg font-mono text-primary-600 dark:text-primary-400">
                      {letter.braille}
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    )
  }

  // Slide mode
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => setViewMode('grid')}>
          <ArrowLeft size={18} className="mr-2" />
          {t('alphabet.backToGrid', 'Back to Grid')}
        </Button>
        <div className="text-sm">
          {currentIndex + 1} {t('alphabet.of', 'of')} {alphabet.letters.length}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="text-center py-12">
            <div className="space-y-8">
              <div>
                <div className="text-8xl font-bold mb-4">{currentLetter.char}</div>
                <div className="text-2xl text-gray-600 dark:text-gray-400 mb-2">
                  {currentLetter.name}
                </div>
                {currentLetter.example && (
                  <div className="text-lg text-gray-500 dark:text-gray-500">
                    Example: {currentLetter.example}
                  </div>
                )}
              </div>

              <div className="flex justify-center items-center space-x-6">
                <div className="text-center">
                  <div className="text-sm font-medium mb-4 text-gray-600 dark:text-gray-400">
                    {t('alphabet.brailleRepresentation', 'Braille Representation')}
                  </div>
                  <BrailleCell pattern={currentLetter.pattern} size="lg" showLabels />
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium mb-4 text-gray-600 dark:text-gray-400">
                    {t('alphabet.brailleCharacter', 'Braille Character')}
                  </div>
                  <div className="text-5xl font-mono text-primary-600 dark:text-primary-400">
                    {currentLetter.braille}
                  </div>
                </div>
              </div>

              <div className="flex justify-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => handleMarkLearned(currentLetter.char)}
                >
                  {learnedLetters.has(currentLetter.char) ? (
                    <>
                      <CheckCircle size={16} className="mr-2" />
                      {t('alphabet.learned', 'Learned')}
                    </>
                  ) : (
                    <>
                      <BookOpen size={16} className="mr-2" />
                      {t('alphabet.markAsLearned', 'Mark as Learned')}
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
          >
            <ArrowLeft size={16} className="mr-2" />
            {t('alphabet.previous', 'Previous')}
          </Button>

        <div className="flex space-x-2">
          {alphabet.letters.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex
                  ? 'bg-primary-600'
                  : learnedLetters.has(alphabet.letters[index].char)
                  ? 'bg-green-500'
                  : 'bg-gray-300 dark:bg-gray-600'
              }`}
            />
          ))}
        </div>

          <Button
            variant="outline"
            onClick={handleNext}
            disabled={currentIndex === alphabet.letters.length - 1}
          >
            {t('alphabet.next', 'Next')}
            <ArrowRight size={16} className="ml-2" />
          </Button>
      </div>
    </div>
  )
}

export default AlphabetLearning

