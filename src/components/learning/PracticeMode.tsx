import React, { useState, useEffect } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrailleCell } from './BrailleCell'
import { brailleTranslator } from '@/services/braille'
import { CheckCircle, X, RotateCcw, Play, Target, Clock } from 'lucide-react'
import type { Language } from '@/types'

interface PracticeModeProps {
  language?: Language
}

export const PracticeMode: React.FC<PracticeModeProps> = ({ language = 'en' }) => {
  const [isActive, setIsActive] = useState(false)
  const [currentChar, setCurrentChar] = useState('')
  const [userPattern, setUserPattern] = useState('000000')
  const [score, setScore] = useState(0)
  const [total, setTotal] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [practiceMode, setPracticeMode] = useState<'free' | 'timed'>('free')

  const mapping = brailleTranslator.getLanguageMapping(language)
  const characters = Object.keys(mapping).filter(c => c.length === 1 && c !== ' ')

  const getRandomChar = () => {
    const randomIndex = Math.floor(Math.random() * characters.length)
    return characters[randomIndex]
  }

  const startPractice = (mode: 'free' | 'timed') => {
    setPracticeMode(mode)
    setIsActive(true)
    setScore(0)
    setTotal(0)
    setUserPattern('000000')
    setShowResult(false)
    const char = getRandomChar()
    setCurrentChar(char)
    if (mode === 'timed') {
      setTimeLeft(60) // 60 seconds
    }
  }

  useEffect(() => {
    if (isActive && practiceMode === 'timed' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (isActive && practiceMode === 'timed' && timeLeft === 0) {
      setIsActive(false)
    }
  }, [isActive, timeLeft, practiceMode])

  const handleDotClick = (dot: number) => {
    if (!isActive || showResult) return

    const positions = [0, 1, 2, 3, 4, 5]
    const pos = positions[dot - 1]
    const newPattern = userPattern.split('')
    newPattern[pos] = newPattern[pos] === '1' ? '0' : '1'
    setUserPattern(newPattern.join(''))
  }

  const handleCheck = () => {
    if (!currentChar || showResult) return

    const correctPattern = mapping[currentChar.toLowerCase()] || mapping[currentChar] || '000000'
    const correct = userPattern === correctPattern

    setIsCorrect(correct)
    setShowResult(true)
    setTotal(total + 1)
    if (correct) {
      setScore(score + 1)
    }

    setTimeout(() => {
      if (isActive) {
        const nextChar = getRandomChar()
        setCurrentChar(nextChar)
        setUserPattern('000000')
        setShowResult(false)
      }
    }, 2000)
  }

  const handleReset = () => {
    setUserPattern('000000')
    setShowResult(false)
  }

  const correctPattern = currentChar ? (mapping[currentChar.toLowerCase()] || mapping[currentChar] || '000000') : '000000'

  if (!isActive) {
    return (
      <Card>
        <div className="flex items-center space-x-2 mb-6">
          <Target className="w-6 h-6 text-primary-600" />
          <h3 className="text-xl font-semibold">Practice Mode</h3>
        </div>

        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Practice building Braille cells by clicking the dots. Choose your practice mode:
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <Button
              variant="outline"
              size="lg"
              className="h-24 flex flex-col items-center justify-center"
              onClick={() => startPractice('free')}
            >
              <Play size={24} className="mb-2" />
              <div className="font-semibold">Free Practice</div>
              <div className="text-xs text-gray-500">No time limit</div>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="h-24 flex flex-col items-center justify-center"
              onClick={() => startPractice('timed')}
            >
              <Target size={24} className="mb-2" />
              <div className="font-semibold">Timed Practice</div>
              <div className="text-xs text-gray-500">60 seconds</div>
            </Button>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Target className="w-6 h-6 text-primary-600" />
          <h3 className="text-xl font-semibold">Practice Mode</h3>
        </div>
        <div className="flex items-center space-x-4">
          {practiceMode === 'timed' && (
            <div className="text-lg font-semibold text-primary-600">
              {timeLeft}s
            </div>
          )}
          <div className="text-sm">
            Score: <span className="font-bold">{score}/{total}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setIsActive(false)}>
            Stop
          </Button>
        </div>
      </div>

      {currentChar && (
        <div className="space-y-6">
          <div className="text-center">
            <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              Build the Braille cell for:
            </div>
            <div className="text-6xl font-bold mb-6">{currentChar.toUpperCase()}</div>
          </div>

          <div className="flex justify-center items-center space-x-8">
            <div className="text-center">
              <div className="text-sm font-medium mb-4 text-gray-600 dark:text-gray-400">
                Your Answer
              </div>
              <BrailleCell
                pattern={userPattern}
                size="lg"
                interactive={!showResult}
                onDotClick={handleDotClick}
                showLabels
              />
              {!showResult && (
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={handleReset}
                >
                  <RotateCcw size={14} className="mr-1" />
                  Reset
                </Button>
              )}
            </div>

            {showResult && (
              <div className="text-center">
                <div className="text-sm font-medium mb-4 text-gray-600 dark:text-gray-400">
                  Correct Answer
                </div>
                <BrailleCell pattern={correctPattern} size="lg" showLabels />
                <div className="mt-4">
                  {isCorrect ? (
                    <CheckCircle className="text-green-600 mx-auto" size={32} />
                  ) : (
                    <X className="text-red-600 mx-auto" size={32} />
                  )}
                </div>
              </div>
            )}
          </div>

          {!showResult && (
            <div className="flex justify-center">
              <Button onClick={handleCheck} size="lg">
                Check Answer
              </Button>
            </div>
          )}

          {showResult && (
            <div className="text-center">
              <p className={`text-lg font-semibold mb-4 ${
                isCorrect ? 'text-green-600' : 'text-red-600'
              }`}>
                {isCorrect ? 'Correct! 🎉' : 'Try again!'}
              </p>
            </div>
          )}
        </div>
      )}
    </Card>
  )
}

