import React, { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrailleCell } from './BrailleCell'
import { brailleTranslator } from '@/services/braille'
import { CheckCircle, X, Trophy, RotateCcw } from 'lucide-react'
import type { Language } from '@/types'

interface QuizQuestion {
  id: number
  type: 'braille-to-char' | 'char-to-braille'
  question: string
  correctAnswer: string
  options: string[]
  braillePattern?: string
}

interface QuickQuizProps {
  language?: Language
}

export const QuickQuiz: React.FC<QuickQuizProps> = ({ language = 'en' }) => {
  const [isActive, setIsActive] = useState(false)
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [quizComplete, setQuizComplete] = useState(false)

  const mapping = brailleTranslator.getLanguageMapping(language)
  const characters = Object.keys(mapping).filter(c => c.length === 1 && c !== ' ')

  const generateQuestions = (): QuizQuestion[] => {
    const generated: QuizQuestion[] = []
    const usedChars = new Set<string>()

    // Generate 10 questions
    for (let i = 0; i < 10; i++) {
      // Get random character not used yet
      let char = ''
      let attempts = 0
      do {
        char = characters[Math.floor(Math.random() * characters.length)]
        attempts++
      } while (usedChars.has(char) && attempts < 50)
      
      usedChars.add(char)
      const pattern = mapping[char.toLowerCase()] || mapping[char] || '000000'

      // Alternate between question types
      if (i % 2 === 0) {
        // Braille to Character
        const wrongOptions = characters
          .filter(c => c !== char && !usedChars.has(c))
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
        
        generated.push({
          id: i + 1,
          type: 'braille-to-char',
          question: 'What character does this Braille cell represent?',
          correctAnswer: char.toUpperCase(),
          options: [char.toUpperCase(), ...wrongOptions.map(c => c.toUpperCase())].sort(() => Math.random() - 0.5),
          braillePattern: pattern,
        })
      } else {
        // Character to Braille
        const wrongPatterns = [
          '100000', '110000', '100100', '100110', '100010',
          '110100', '110110', '110010', '010100', '010110',
        ].filter(p => p !== pattern).sort(() => Math.random() - 0.5).slice(0, 3)

        generated.push({
          id: i + 1,
          type: 'char-to-braille',
          question: `What is the Braille pattern for "${char.toUpperCase()}"?`,
          correctAnswer: pattern,
          options: [pattern, ...wrongPatterns].sort(() => Math.random() - 0.5),
        })
      }
    }

    return generated
  }

  const startQuiz = () => {
    const newQuestions = generateQuestions()
    setQuestions(newQuestions)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setQuizComplete(false)
    setIsActive(true)
  }

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return
    setSelectedAnswer(answer)
  }

  const handleSubmit = () => {
    if (!selectedAnswer) return

    const question = questions[currentQuestion]
    const isCorrect = selectedAnswer === question.correctAnswer

    if (isCorrect) {
      setScore(score + 1)
    }

    setShowResult(true)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizComplete(true)
    }
  }

  const handleRestart = () => {
    startQuiz()
  }

  if (!isActive) {
    return (
      <Card>
        <div className="flex items-center space-x-2 mb-6">
          <Trophy className="w-6 h-6 text-primary-600" />
          <h3 className="text-xl font-semibold">Quick Quiz</h3>
        </div>

        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Test your Braille knowledge with 10 questions. Mix of character-to-Braille and Braille-to-character questions.
          </p>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-primary-600">10</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Questions</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">Mixed</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Question Types</div>
              </div>
            </div>
          </div>

          <Button onClick={startQuiz} size="lg" className="w-full">
            <Trophy size={18} className="mr-2" />
            Start Quiz
          </Button>
        </div>
      </Card>
    )
  }

  if (quizComplete) {
    const percentage = Math.round((score / questions.length) * 100)
    return (
      <Card>
        <div className="text-center py-8">
          <Trophy className={`mx-auto mb-4 ${percentage >= 70 ? 'text-yellow-600' : 'text-gray-400'}`} size={64} />
          <h3 className="text-3xl font-bold mb-4">Quiz Complete!</h3>
          <div className="text-5xl font-bold text-primary-600 mb-2">
            {score} / {questions.length}
          </div>
          <div className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            {percentage}% Correct
          </div>
          <div className="mb-6">
            {percentage >= 90 && <p className="text-green-600 font-semibold">Excellent! 🌟</p>}
            {percentage >= 70 && percentage < 90 && <p className="text-yellow-600 font-semibold">Good job! 👍</p>}
            {percentage < 70 && <p className="text-orange-600 font-semibold">Keep practicing! 💪</p>}
          </div>
          <div className="flex justify-center space-x-4">
            <Button variant="outline" onClick={handleRestart}>
              <RotateCcw size={16} className="mr-2" />
              Try Again
            </Button>
            <Button onClick={() => setIsActive(false)}>
              Back to Academy
            </Button>
          </div>
        </div>
      </Card>
    )
  }

  const question = questions[currentQuestion]

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Trophy className="w-6 h-6 text-primary-600" />
          <h3 className="text-xl font-semibold">Quick Quiz</h3>
        </div>
        <div className="text-sm">
          Question {currentQuestion + 1} of {questions.length} | Score: {score}
        </div>
      </div>

      <div className="space-y-6">
        <div className="text-center">
          <div className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-4">
            {question.question}
          </div>

          {question.type === 'braille-to-char' && question.braillePattern && (
            <div className="flex justify-center mb-6">
              <BrailleCell pattern={question.braillePattern} size="lg" showLabels />
            </div>
          )}

          {question.type === 'char-to-braille' && (
            <div className="text-6xl font-bold mb-6">
              {question.question.match(/"([^"]+)"/)?.[1]}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === option
            const isCorrect = option === question.correctAnswer
            const showCorrect = showResult && isCorrect
            const showIncorrect = showResult && isSelected && !isCorrect

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={showResult}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  showCorrect
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                    : showIncorrect
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                    : isSelected
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  {question.type === 'char-to-braille' ? (
                    <span className="text-lg font-mono">{option}</span>
                  ) : (
                    <span className="text-2xl font-bold">{option}</span>
                  )}
                  {showCorrect && <CheckCircle className="text-green-600" size={20} />}
                  {showIncorrect && <X className="text-red-600" size={20} />}
                </div>
              </button>
            )
          })}
        </div>

        {!showResult ? (
          <div className="flex justify-center">
            <Button onClick={handleSubmit} disabled={!selectedAnswer} size="lg">
              Submit Answer
            </Button>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className={`text-lg font-semibold ${
              selectedAnswer === question.correctAnswer ? 'text-green-600' : 'text-red-600'
            }`}>
              {selectedAnswer === question.correctAnswer ? 'Correct! 🎉' : `Wrong! The correct answer is: ${question.correctAnswer}`}
            </div>
            <Button onClick={handleNext} size="lg">
              {currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Button>
          </div>
        )}
      </div>
    </Card>
  )
}





