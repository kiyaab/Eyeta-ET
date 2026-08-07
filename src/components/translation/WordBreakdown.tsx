import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { brailleTranslator } from '@/services/braille'
import type { Language } from '@/types'

interface WordBreakdownProps {
  text: string
  language: Language
  mode: 'text-to-braille' | 'braille-to-text'
}

interface WordItem {
  word: string
  braille: string
  characters: Array<{ char: string; braille: string }>
}

export const WordBreakdown: React.FC<WordBreakdownProps> = ({ text, language, mode }) => {
  const { t } = useTranslation()
  const [selectedWord, setSelectedWord] = useState<number | null>(null)

  if (!text.trim()) return null

  // Split text into words, preserving punctuation
  const words: WordItem[] = text.split(/\s+/).filter(w => w.trim()).map((word) => {
    // Keep original word for display
    const originalWord = word
    // Clean word for translation (remove punctuation)
    const cleanWord = word.replace(/[^\w\u1200-\u137F\u0600-\u06FF]/g, '')
    
    if (!cleanWord) {
      // Handle punctuation-only words
      return {
        word: originalWord,
        braille: originalWord,
        characters: originalWord.split('').map((char) => ({
          char,
          braille: mode === 'text-to-braille'
            ? brailleTranslator.textToBraille(char, language)
            : '',
        })),
      }
    }
    
    const braille = mode === 'text-to-braille' 
      ? brailleTranslator.textToBraille(cleanWord, language)
      : ''
    
    const characters = cleanWord.split('').map((char) => ({
      char,
      braille: mode === 'text-to-braille'
        ? brailleTranslator.textToBraille(char, language)
        : '',
    }))

    return { word: cleanWord || originalWord, braille, characters }
  })

  return (
    <Card className="mt-6">
      <h3 className="text-lg font-semibold mb-4">{t('translate.wordBreakdown', 'Word-by-Word Breakdown')}</h3>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {words.map((wordItem, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`p-3 rounded-lg border-2 transition-all cursor-pointer ${
              selectedWord === index
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
            }`}
            onClick={() => setSelectedWord(selectedWord === index ? null : index)}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <span className="font-semibold text-lg">{wordItem.word}</span>
                <span className="text-2xl font-mono text-primary-600 dark:text-primary-400">
                  {wordItem.braille}
                </span>
              </div>
              <span className="text-xs text-gray-500">{t('translate.clickToExpand', 'Click to expand')}</span>
            </div>
            
            {selectedWord === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700"
              >
                <div className="text-sm font-medium mb-2 text-gray-600 dark:text-gray-400">
                  {t('translate.characterBreakdown', 'Character Breakdown:')}
                </div>
                <div className="flex flex-wrap gap-2">
                  {wordItem.characters.map((charItem, charIndex) => (
                    <div
                      key={charIndex}
                      className="flex flex-col items-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg"
                    >
                      <span className="text-lg font-semibold mb-1">{charItem.char}</span>
                      <span className="text-xl font-mono text-primary-600 dark:text-primary-400">
                        {charItem.braille}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </Card>
  )
}

