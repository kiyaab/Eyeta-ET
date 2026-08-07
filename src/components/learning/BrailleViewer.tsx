import React, { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { BrailleCell } from './BrailleCell'
import { brailleTranslator } from '@/services/braille'
import { Eye, Search } from 'lucide-react'
import type { Language } from '@/types'

export const BrailleViewer: React.FC = () => {
  const { t } = useTranslation()
  const [input, setInput] = useState('')
  const [language, setLanguage] = useState<Language>('en')
  const [result, setResult] = useState<{ char: string; braille: string; pattern: string } | null>(null)

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'am', name: 'አማርኛ' },
    { code: 'om', name: 'Oromoo' },
    { code: 'ti', name: 'ትግርኛ' },
    { code: 'aa', name: 'Afar' },
    { code: 'so', name: 'Soomaali' },
    { code: 'ar', name: 'العربية' },
  ]

  const handleView = () => {
    if (!input.trim()) return

    const char = input.trim()[0]
    const mapping = brailleTranslator.getLanguageMapping(language)
    const pattern = mapping[char.toLowerCase()] || mapping[char] || '000000'
    const braille = brailleTranslator.textToBraille(char, language)

    setResult({
      char,
      braille,
      pattern,
    })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleView()
    }
  }

  return (
    <Card>
      <div className="flex items-center space-x-2 mb-6">
        <Eye className="w-6 h-6 text-primary-600" />
        <h3 className="text-xl font-semibold">{t('learning.brailleViewer.title', 'Braille Cell Viewer')}</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">{t('settings.language', 'Language')}</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">{t('learning.brailleViewer.enterCharacter', 'Enter Character')}</label>
          <div className="flex space-x-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t('learning.brailleViewer.typeCharacter', 'Type a character (e.g., A, ሀ, ا)')}
              maxLength={1}
              className="flex-1"
            />
            <Button onClick={handleView}>
              <Search size={16} className="mr-2" />
              {t('learning.brailleViewer.view', 'View')}
            </Button>
          </div>
        </div>

        {result && (
          <div className="mt-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <div className="text-center space-y-6">
              <div>
                <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                  {t('alphabet.character', 'Character')}
                </div>
                <div className="text-5xl font-bold">{result.char}</div>
              </div>

              <div>
                <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-4">
                  {t('alphabet.brailleRepresentation', 'Braille Representation')}
                </div>
                <div className="flex justify-center items-center space-x-4">
                  <BrailleCell pattern={result.pattern} size="lg" showLabels />
                  <div className="text-3xl font-mono text-primary-600 dark:text-primary-400">
                    {result.braille}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                  {t('alphabet.patternCode', 'Pattern Code')}
                </div>
                <div className="text-lg font-mono bg-white dark:bg-gray-800 px-4 py-2 rounded border border-gray-300 dark:border-gray-600 inline-block">
                  {result.pattern}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <strong>{t('alphabet.tip', 'Tip')}:</strong> {t('alphabet.tipText', 'Enter any character from the selected language to see its Braille representation. The pattern shows which dots are raised (1) and which are flat (0).')}
          </p>
        </div>
      </div>
    </Card>
  )
}

