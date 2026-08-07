import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import {
  Languages,
  GraduationCap,
  FileText,
  Mic,
  Image as ImageIcon,
  Sparkles,
  Zap,
  Globe,
} from 'lucide-react'

const Home: React.FC = () => {
  const { t } = useTranslation()

  const features = [
    {
      id: 'textToBraille',
      icon: Languages,
      title: t('translate.textToBraille'),
      description: t('home.textToBrailleDesc', 'Translate text to Braille instantly'),
      link: '/translate',
      color: 'bg-blue-500',
    },
    {
      id: 'brailleToText',
      icon: FileText,
      title: t('translate.brailleToText'),
      description: t('home.brailleToTextDesc', 'Convert Braille back to text'),
      link: '/translate',
      color: 'bg-green-500',
    },
    {
      id: 'voiceToBraille',
      icon: Mic,
      title: t('translate.voiceToBraille'),
      description: t('home.voiceToBrailleDesc', 'Voice input to Braille translation'),
      link: '/translate',
      color: 'bg-purple-500',
    },
    {
      id: 'imageToBraille',
      icon: ImageIcon,
      title: t('translate.imageToBraille'),
      description: t('home.imageToBrailleDesc', 'OCR images to Braille'),
      link: '/translate',
      color: 'bg-orange-500',
    },
  ]

  // Real stats from store
  const { translations } = useStore()
  const stats = [
    { label: t('home.languagesSupported', 'Languages Supported'), value: '7' },
    { label: t('home.yourTranslations', 'Your Translations'), value: translations.length.toString() },
    { label: t('home.availableLessons', 'Available Lessons'), value: '20+' },
    { label: t('home.features', 'Features'), value: '6' },
  ]

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center py-12"
      >
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
          {t('app.name')}
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          {t('app.tagline')}
        </p>
        <div className="flex justify-center space-x-4">
          <Link to="/translate">
            <Button size="lg">
              <Languages className="mr-2" size={20} />
              {t('home.startTranslating', 'Start Translating')}
            </Button>
          </Link>
          <Link to="/academy">
            <Button variant="outline" size="lg">
              <GraduationCap className="mr-2" size={20} />
              {t('home.learnBraille', 'Learn Braille')}
            </Button>
          </Link>
        </div>
      </motion.section>

      {/* Stats */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {stat.label}
            </div>
          </Card>
        ))}
      </motion.section>

      {/* Features */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          {t('home.powerfulFeatures', 'Powerful Features')}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              <Card hover className="h-full">
                <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                  <feature.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {t(`home.${feature.id}Desc`, feature.description)}
                </p>
                <Link to={feature.link}>
                  <Button variant="ghost" size="sm">
                    {t('home.tryIt', 'Try it →')}
                  </Button>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Highlights */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="grid md:grid-cols-3 gap-6"
      >
        <Card>
          <Globe className="w-8 h-8 text-primary-600 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {t('home.multiLanguageSupport', 'Multi-Language Support')}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {t('home.multiLanguageDesc', 'Support for Amharic, Oromo, Tigrinya, Afar, Somali, English, Arabic, and more')}
          </p>
        </Card>
        <Card>
          <Zap className="w-8 h-8 text-primary-600 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {t('home.realTimeTranslation', 'Real-Time Translation')}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {t('home.realTimeDesc', 'Instant translation with live preview and smart suggestions')}
          </p>
        </Card>
        <Card>
          <Sparkles className="w-8 h-8 text-primary-600 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {t('home.interactiveLearning', 'Interactive Learning')}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {t('home.interactiveDesc', 'Gamified lessons, quizzes, and progress tracking')}
          </p>
        </Card>
      </motion.section>
    </div>
  )
}

export default Home

