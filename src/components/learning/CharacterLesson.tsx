import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrailleCell } from './BrailleCell'
import { brailleTranslator } from '@/services/braille'
import { CheckCircle, X, ArrowRight, ArrowLeft } from 'lucide-react'
import type { Language } from '@/types'

interface CharacterLessonProps {
  language: Language
  characters: Array<{ char: string; name?: string }>
  onComplete?: () => void
}

export const CharacterLesson: React.FC<CharacterLessonProps> = ({
  language,
  characters,
  onComplete,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [userPattern, setUserPattern] = useState('000000')
  const [showAnswer, setShowAnswer] = useState(false)
  const [score, setScore] = useState(0)
  const [attempts, setAttempts] = useState(0)

  const currentChar = characters[currentIndex]
  const mapping = brailleTranslator.getLanguageMapping(language)
  const correctPattern = mapping[currentChar.char.toLowerCase()] || '000000'

  const handleDotClick = (dot: number) => {
    const positions = [0, 1, 2, 3, 4, 5]
    const pos = positions[dot - 1]
    const newPattern = userPattern.split('')
    newPattern[pos] = newPattern[pos] === '1' ? '0' : '1'
    setUserPattern(newPattern.join(''))
    setShowAnswer(false)
  }

  const handleCheck = () => {
    setAttempts(attempts + 1)
    if (userPattern === correctPattern) {
      setScore(score + 1)
      setShowAnswer(true)
      setTimeout(() => {
        if (currentIndex < characters.length - 1) {
          setCurrentIndex(currentIndex + 1)
          setUserPattern('000000')
          setShowAnswer(false)
        } else {
          onComplete?.()
        }
      }, 1500)
    } else {
      setShowAnswer(true)
    }
  }

  const handleNext = () => {
    if (currentIndex < characters.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setUserPattern('000000')
      setShowAnswer(false)
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setUserPattern('000000')
      setShowAnswer(false)
    }
  }

  const progress = ((currentIndex + 1) / characters.length) * 100

  return (
    <Card>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">
            Progress: {currentIndex + 1} / {characters.length}
          </span>
          <span className="text-sm font-medium">
            Score: {score} / {attempts}
          </span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary-600"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="text-center mb-8">
        <motion.div
          key={currentChar.char}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-6"
        >
          <div className="text-6xl font-bold mb-4">{currentChar.char}</div>
          {currentChar.name && (
            <div className="text-lg text-gray-600 dark:text-gray-400">{currentChar.name}</div>
          )}
        </motion.div>

        <div className="flex justify-center items-center space-x-8 mb-6">
          <div className="text-center">
            <div className="text-sm font-medium mb-2 text-gray-600 dark:text-gray-400">
              Your Answer
            </div>
            <BrailleCell
              pattern={userPattern}
              size="lg"
              interactive
              onDotClick={handleDotClick}
              showLabels
            />
          </div>

          {showAnswer && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-center"
            >
              <div className="text-sm font-medium mb-2 text-gray-600 dark:text-gray-400">
                Correct Answer
              </div>
              <BrailleCell
                pattern={correctPattern}
                size="lg"
                showLabels
              />
              <div className="mt-2">
                {userPattern === correctPattern ? (
                  <CheckCircle className="text-green-600 mx-auto" size={24} />
                ) : (
                  <X className="text-red-600 mx-auto" size={24} />
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
        >
          <ArrowLeft size={16} className="mr-1" />
          Previous
        </Button>

        <Button onClick={handleCheck} disabled={showAnswer && userPattern === correctPattern}>
          {showAnswer && userPattern === correctPattern ? 'Correct!' : 'Check Answer'}
        </Button>

        <Button
          variant="outline"
          onClick={handleNext}
          disabled={currentIndex === characters.length - 1}
        >
          Next
          <ArrowRight size={16} className="ml-1" />
        </Button>
      </div>
    </Card>
  )
}





