import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { CharacterLesson } from '@/components/learning/CharacterLesson'
import { BrailleCell } from '@/components/learning/BrailleCell'
import { ArrowLeft, Play, CheckCircle } from 'lucide-react'
import { brailleTranslator } from '@/services/braille'
import type { Language } from '@/types'

const LessonView: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [currentStep, setCurrentStep] = useState(0)
  const [completed, setCompleted] = useState(false)

  // Mock lesson data - in real app, fetch from API
  const lesson = {
    id: id || '1',
    title: 'English Braille Alphabet',
    language: 'en' as Language,
    steps: [
      {
        type: 'intro',
        title: 'Introduction to Braille',
        content: 'Braille is a tactile writing system used by people who are visually impaired. Each Braille cell consists of six dots arranged in two columns of three dots.',
      },
      {
        type: 'practice',
        title: 'Learn the Alphabet',
        characters: 'abcdefghijklmnopqrstuvwxyz'.split('').map((char) => ({
          char,
          name: `Letter ${char.toUpperCase()}`,
        })),
      },
    ],
  }

  const currentStepData = lesson.steps[currentStep]

  const handleComplete = () => {
    if (currentStep < lesson.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setCompleted(true)
    }
  }

  if (completed) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card className="text-center py-12">
          <CheckCircle className="mx-auto mb-4 text-green-600" size={64} />
          <h2 className="text-3xl font-bold mb-4">Lesson Completed!</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Congratulations! You've completed "{lesson.title}"
          </p>
          <div className="flex justify-center space-x-4">
            <Button variant="outline" onClick={() => navigate('/academy')}>
              Back to Academy
            </Button>
            <Button onClick={() => {
              setCurrentStep(0)
              setCompleted(false)
            }}>
              Review Lesson
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={() => navigate('/academy')}>
          <ArrowLeft size={18} className="mr-2" />
          Back
        </Button>
        <h1 className="text-3xl font-bold">{lesson.title}</h1>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">
            Step {currentStep + 1} of {lesson.steps.length}
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {Math.round(((currentStep + 1) / lesson.steps.length) * 100)}% Complete
          </span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary-600"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / lesson.steps.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {currentStepData.type === 'intro' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <h2 className="text-2xl font-semibold mb-4">{currentStepData.title}</h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
              {currentStepData.content}
            </p>
            <div className="flex justify-center mb-6">
              <BrailleCell pattern="100000" size="lg" showLabels />
            </div>
            <div className="flex justify-end">
              <Button onClick={handleComplete}>
                Continue
                <ArrowLeft size={16} className="ml-2 rotate-180" />
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      {currentStepData.type === 'practice' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <CharacterLesson
            language={lesson.language}
            characters={currentStepData.characters}
            onComplete={handleComplete}
          />
        </motion.div>
      )}
    </div>
  )
}

export default LessonView





