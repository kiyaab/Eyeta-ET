import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrailleCell } from '@/components/learning/BrailleCell'
import { BrailleViewer } from '@/components/learning/BrailleViewer'
import { PracticeMode } from '@/components/learning/PracticeMode'
import { QuickQuiz } from '@/components/learning/QuickQuiz'
import {
  BookOpen,
  Award,
  Trophy,
  CheckCircle,
  Play,
  Lock,
  TrendingUp,
  Eye,
  Keyboard,
  Target,
} from 'lucide-react'
import { brailleTranslator } from '@/services/braille'
import type { Lesson } from '@/types'

const Academy: React.FC = () => {
  const { t } = useTranslation()
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  const [activeTool, setActiveTool] = useState<'viewer' | 'practice' | 'quiz' | null>(null)

  // Enhanced lessons data with real Braille learning content
  const lessons: Lesson[] = [
    {
      id: '1',
      title: 'Introduction to Braille',
      description: 'Learn the basics of Braille system and cell structure',
      language: 'en',
      content: [],
      difficulty: 'beginner',
      estimatedTime: 15,
      completed: false,
      progress: 0,
    },
    {
      id: '2',
      title: 'English Braille Alphabet (A-Z)',
      description: 'Master all 26 English letters in Braille',
      language: 'en',
      content: [],
      difficulty: 'beginner',
      estimatedTime: 30,
      completed: false,
      progress: 0,
    },
    {
      id: '3',
      title: 'Amharic Braille Alphabet',
      description: 'Learn Amharic characters in Braille',
      language: 'am',
      content: [],
      difficulty: 'beginner',
      estimatedTime: 30,
      completed: false,
      progress: 0,
    },
    {
      id: '4',
      title: 'Numbers (0-9)',
      description: 'Learn Braille numbers and number indicator',
      language: 'en',
      content: [],
      difficulty: 'beginner',
      estimatedTime: 20,
      completed: false,
      progress: 0,
    },
    {
      id: '5',
      title: 'Punctuation Marks',
      description: 'Master punctuation in Braille',
      language: 'en',
      content: [],
      difficulty: 'intermediate',
      estimatedTime: 25,
      completed: false,
      progress: 0,
    },
    {
      id: '6',
      title: 'Arabic Braille Alphabet',
      description: 'Learn Arabic characters in Braille',
      language: 'ar',
      content: [],
      difficulty: 'beginner',
      estimatedTime: 30,
      completed: false,
      progress: 0,
    },
  ]

  // Get sample characters for preview
  const getSampleCharacters = (language: string) => {
    const mapping = brailleTranslator.getLanguageMapping(language)
    return Object.keys(mapping).slice(0, 6)
  }

  const badges = [
    { id: '1', name: 'First Steps', icon: '🎯', earned: true },
    { id: '2', name: 'Quick Learner', icon: '⚡', earned: true },
    { id: '3', name: 'Master Translator', icon: '🏆', earned: false },
    { id: '4', name: 'Language Expert', icon: '🌍', earned: false },
  ]

  const stats = {
    lessonsCompleted: 5,
    totalLessons: 20,
    currentStreak: 7,
    totalTime: 120,
    accuracy: 85,
  }

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'am', name: 'አማርኛ' },
    { code: 'om', name: 'Oromoo' },
    { code: 'ti', name: 'ትግርኛ' },
    { code: 'ar', name: 'العربية' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {t('academy.title')}
        </h1>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center space-x-3">
            <BookOpen className="text-primary-600" size={24} />
            <div>
              <div className="text-2xl font-bold">{stats.lessonsCompleted}/{stats.totalLessons}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Lessons</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center space-x-3">
            <TrendingUp className="text-green-600" size={24} />
            <div>
              <div className="text-2xl font-bold">{stats.currentStreak}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Day Streak</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center space-x-3">
            <Award className="text-yellow-600" size={24} />
            <div>
              <div className="text-2xl font-bold">{stats.accuracy}%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center space-x-3">
            <Trophy className="text-purple-600" size={24} />
            <div>
              <div className="text-2xl font-bold">{stats.totalTime}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Minutes</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Language Filter */}
      <div>
        <label className="block text-sm font-medium mb-2">{t('academy.filterByLanguage', 'Filter by Language')}</label>
        <div className="flex flex-wrap gap-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLanguage(lang.code)}
              className={`px-4 py-2 rounded-lg border transition-colors ${
                selectedLanguage === lang.code
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      </div>

      {/* Alphabet Learning */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Alphabet Learning</h2>
        <Card className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Learn Alphabets</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Master the Braille alphabet for all supported languages
              </p>
            </div>
            <Link to={`/alphabet/${selectedLanguage}`}>
              <Button size="lg">
                <BookOpen size={18} className="mr-2" />
                Start Learning
              </Button>
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
            {languages.map((lang) => (
              <Link key={lang.code} to={`/alphabet/${lang.code}`}>
                <button className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:border-primary-400 transition-colors text-sm">
                  {lang.name}
                </button>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      {/* Lessons */}
      <div>
        <h2 className="text-2xl font-bold mb-4">{t('academy.lessons', 'Lessons')}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {lessons
            .filter((lesson) => lesson.language === selectedLanguage || selectedLanguage === 'all')
            .map((lesson, index) => (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="h-full">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      lesson.difficulty === 'beginner' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                      lesson.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {lesson.difficulty}
                    </div>
                    {lesson.completed ? (
                      <CheckCircle className="text-green-600" size={20} />
                    ) : (
                      <Lock className="text-gray-400" size={20} />
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{lesson.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{lesson.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{lesson.estimatedTime} min</span>
                    {lesson.progress && lesson.progress > 0 && (
                      <div className="flex-1 mx-4">
                        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary-600 transition-all"
                            style={{ width: `${lesson.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                    <Link to={`/lesson/${lesson.id}`}>
                    <Button size="sm" variant={lesson.completed ? 'outline' : 'primary'}>
                      {lesson.completed ? t('academy.review', 'Review') : <><Play size={14} className="mr-1" /> {t('academy.start', 'Start')}</>}
                    </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
        </div>
      </div>

      {/* Interactive Braille Learning Tools */}
      <div>
        <h2 className="text-2xl font-bold mb-4">{t('academy.interactiveTools', 'Interactive Learning Tools')}</h2>
        
        {activeTool === null && (
          <div className="grid md:grid-cols-3 gap-4">
            <Card hover className="cursor-pointer" onClick={() => setActiveTool('viewer')}>
              <Eye className="w-8 h-8 text-primary-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{t('academy.brailleViewer', 'Braille Cell Viewer')}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {t('academy.visualizeCharacter', 'Visualize any character in Braille')}
              </p>
              <div className="flex justify-center mb-4">
                <BrailleCell pattern="100000" size="md" showLabels />
              </div>
              <Button variant="outline" size="sm" className="w-full">
                {t('academy.tryIt', 'Try It')}
              </Button>
            </Card>

            <Card hover className="cursor-pointer" onClick={() => setActiveTool('practice')}>
              <Keyboard className="w-8 h-8 text-primary-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{t('academy.practiceMode', 'Practice Mode')}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {t('academy.interactivePractice', 'Interactive character practice')}
              </p>
              <div className="flex justify-center mb-4 space-x-2">
                {getSampleCharacters(selectedLanguage).map((char, i) => {
                  const mapping = brailleTranslator.getLanguageMapping(selectedLanguage)
                  const pattern = mapping[char] || '000000'
                  return (
                    <BrailleCell key={i} pattern={pattern} size="sm" />
                  )
                })}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                {t('academy.startPractice', 'Start Practice')}
              </Button>
            </Card>

            <Card hover className="cursor-pointer" onClick={() => setActiveTool('quiz')}>
              <Target className="w-8 h-8 text-primary-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{t('academy.quickQuiz', 'Quick Quiz')}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {t('academy.testKnowledge', 'Test your Braille knowledge')}
              </p>
              <div className="text-center mb-4">
                <span className="text-2xl font-bold text-primary-600">10</span>
                <span className="text-gray-600 dark:text-gray-400"> {t('academy.questions', 'questions')}</span>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                {t('academy.takeQuiz', 'Take Quiz')}
              </Button>
            </Card>
          </div>
        )}

        {activeTool === 'viewer' && (
          <div>
            <Button variant="ghost" onClick={() => setActiveTool(null)} className="mb-4">
              ← Back to Tools
            </Button>
            <BrailleViewer />
          </div>
        )}

        {activeTool === 'practice' && (
          <div>
            <Button variant="ghost" onClick={() => setActiveTool(null)} className="mb-4">
              ← Back to Tools
            </Button>
            <PracticeMode language={selectedLanguage as Language} />
          </div>
        )}

        {activeTool === 'quiz' && (
          <div>
            <Button variant="ghost" onClick={() => setActiveTool(null)} className="mb-4">
              ← Back to Tools
            </Button>
            <QuickQuiz language={selectedLanguage as Language} />
          </div>
        )}
      </div>

      {/* Badges */}
      <div>
        <h2 className="text-2xl font-bold mb-4">{t('academy.badges', 'Badges')}</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {badges.map((badge) => (
            <Card key={badge.id} className="text-center">
              <div className="text-4xl mb-2">{badge.icon}</div>
              <div className="font-semibold mb-1">{badge.name}</div>
              {badge.earned ? (
                <div className="text-sm text-green-600">Earned</div>
              ) : (
                <div className="text-sm text-gray-400">Locked</div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Academy

