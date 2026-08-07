import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useStore } from '@/store/useStore'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import {
  History,
  Bookmark,
  Save,
  BarChart3,
  Calendar,
  Trash2,
  Star,
  Download,
  Eye,
} from 'lucide-react'
import { formatDate } from '@/lib/utils'
import type { Translation } from '@/types'

const Dashboard: React.FC = () => {
  const { t } = useTranslation()
  const { translations, deleteTranslation, bookmarkTranslation } = useStore()
  const [activeTab, setActiveTab] = useState<'history' | 'bookmarks' | 'saved'>('history')

  const bookmarkedTranslations = translations.filter((t) => t.isBookmarked)
  const recentTranslations = translations.slice(0, 10)

  const stats = {
    totalTranslations: translations.length,
    bookmarks: bookmarkedTranslations.length,
    thisWeek: translations.filter((t) => {
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return new Date(t.timestamp) > weekAgo
    }).length,
    languages: new Set(translations.map((t) => t.sourceLanguage)).size,
  }

  const handleDelete = (id: string) => {
    if (confirm(t('dashboard.deleteConfirm', 'Are you sure you want to delete this translation?'))) {
      deleteTranslation(id)
    }
  }

  const renderTranslation = (translation: Translation) => (
    <Card key={translation.id} className="mb-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded text-xs font-medium">
              {translation.mode}
            </span>
            <span className="text-sm text-gray-500">
              {translation.sourceLanguage} → {translation.targetLanguage}
            </span>
            <span className="text-sm text-gray-500">
              {formatDate(translation.timestamp)}
            </span>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{t('dashboard.input', 'Input')}</div>
              <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg text-sm">
                {translation.input.substring(0, 100)}
                {translation.input.length > 100 && '...'}
              </div>
            </div>
            <div>
              <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{t('dashboard.output', 'Output')}</div>
              <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg text-sm font-mono">
                {translation.output.substring(0, 100)}
                {translation.output.length > 100 && '...'}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col space-y-2 ml-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => bookmarkTranslation(translation.id)}
            aria-label={translation.isBookmarked ? 'Remove bookmark' : 'Bookmark'}
          >
            <Star
              size={16}
              className={translation.isBookmarked ? 'fill-yellow-400 text-yellow-400' : ''}
            />
          </Button>
          <Button variant="ghost" size="sm" aria-label="View">
            <Eye size={16} />
          </Button>
          <Button variant="ghost" size="sm" aria-label="Download">
            <Download size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDelete(translation.id)}
            aria-label="Delete"
          >
            <Trash2 size={16} className="text-red-600" />
          </Button>
        </div>
      </div>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {t('dashboard.title')}
        </h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center space-x-3">
            <History className="text-primary-600" size={24} />
            <div>
            <div className="text-2xl font-bold">{stats.totalTranslations}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('dashboard.totalTranslations', 'Total Translations')}</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center space-x-3">
            <Bookmark className="text-yellow-600" size={24} />
            <div>
            <div className="text-2xl font-bold">{stats.bookmarks}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('dashboard.bookmarksCount', 'Bookmarks')}</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center space-x-3">
            <Calendar className="text-green-600" size={24} />
            <div>
            <div className="text-2xl font-bold">{stats.thisWeek}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('dashboard.thisWeek', 'This Week')}</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center space-x-3">
            <BarChart3 className="text-purple-600" size={24} />
            <div>
            <div className="text-2xl font-bold">{stats.languages}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('dashboard.languages', 'Languages')}</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2 font-medium transition-colors border-b-2 ${
            activeTab === 'history'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          <History size={18} className="inline mr-2" />
          {t('dashboard.history', 'History')}
        </button>
        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`px-4 py-2 font-medium transition-colors border-b-2 ${
            activeTab === 'bookmarks'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          <Bookmark size={18} className="inline mr-2" />
          {t('dashboard.bookmarks', 'Bookmarks')}
        </button>
        <button
          onClick={() => setActiveTab('saved')}
          className={`px-4 py-2 font-medium transition-colors border-b-2 ${
            activeTab === 'saved'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          <Save size={18} className="inline mr-2" />
          {t('dashboard.saved', 'Saved')}
        </button>
      </div>

      {/* Content */}
      <div>
        {activeTab === 'history' && (
          <div>
            {recentTranslations.length > 0 ? (
              recentTranslations.map(renderTranslation)
            ) : (
              <Card className="text-center py-12">
                <History className="mx-auto mb-4 text-gray-400" size={48} />
                <p className="text-gray-600 dark:text-gray-400">{t('dashboard.noHistory', 'No translation history yet')}</p>
              </Card>
            )}
          </div>
        )}

        {activeTab === 'bookmarks' && (
          <div>
            {bookmarkedTranslations.length > 0 ? (
              bookmarkedTranslations.map(renderTranslation)
            ) : (
              <Card className="text-center py-12">
                <Bookmark className="mx-auto mb-4 text-gray-400" size={48} />
                <p className="text-gray-600 dark:text-gray-400">{t('dashboard.noBookmarks', 'No bookmarks yet')}</p>
              </Card>
            )}
          </div>
        )}

        {activeTab === 'saved' && (
          <div>
            <Card className="text-center py-12">
              <Save className="mx-auto mb-4 text-gray-400" size={48} />
                <p className="text-gray-600 dark:text-gray-400">{t('dashboard.noSaved', 'No saved translations yet')}</p>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard

