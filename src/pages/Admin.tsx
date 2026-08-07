import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import {
  Languages,
  Settings,
  BookOpen,
  FileText,
  Users,
  BarChart3,
  FileSearch,
  Activity,
  Plus,
  Edit,
  Trash2,
} from 'lucide-react'

const Admin: React.FC = () => {
  const { t } = useTranslation()
  const [activeSection, setActiveSection] = useState<'languages' | 'rules' | 'lessons' | 'users' | 'analytics'>('languages')

  const sections = [
    { id: 'languages', label: t('admin.languages'), icon: Languages },
    { id: 'rules', label: t('admin.rules'), icon: Settings },
    { id: 'lessons', label: t('admin.lessons'), icon: BookOpen },
    { id: 'users', label: t('admin.users'), icon: Users },
    { id: 'analytics', label: t('admin.analytics'), icon: BarChart3 },
  ]

  const languages = [
    { code: 'en', name: 'English', status: 'active', mappings: 52 },
    { code: 'am', name: 'አማርኛ', status: 'active', mappings: 33 },
    { code: 'ar', name: 'العربية', status: 'active', mappings: 28 },
  ]

  const users = [
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'user', translations: 45 },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'user', translations: 32 },
    { id: '3', name: 'Admin User', email: 'admin@example.com', role: 'admin', translations: 0 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {t('admin.title')}
        </h1>
      </div>

      {/* Section Navigation */}
      <div className="flex flex-wrap gap-2">
        {sections.map((section) => {
          const Icon = section.icon
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${
                activeSection === section.id
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'
              }`}
            >
              <Icon size={18} />
              <span>{section.label}</span>
            </button>
          )
        })}
      </div>

      {/* Languages Section */}
      {activeSection === 'languages' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Language Manager</h2>
            <Button>
              <Plus size={18} className="mr-2" />
              Add Language
            </Button>
          </div>
          <div className="grid gap-4">
            {languages.map((lang) => (
              <Card key={lang.code}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-lg">{lang.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Code: {lang.code} • {lang.mappings} mappings
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs ${
                      lang.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {lang.status}
                    </span>
                    <Button variant="ghost" size="sm">
                      <Edit size={16} />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 size={16} className="text-red-600" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Rules Section */}
      {activeSection === 'rules' && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Braille Rules Editor</h2>
          <Card>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Language</label>
                <select className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800">
                  <option>English</option>
                  <option>አማርኛ</option>
                  <option>العربية</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Character</label>
                <Input placeholder="Enter character" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Braille Pattern</label>
                <Input placeholder="Enter Braille pattern (e.g., 100000)" />
              </div>
              <Button>Save Rule</Button>
            </div>
          </Card>
        </div>
      )}

      {/* Users Section */}
      {activeSection === 'users' && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">User Management</h2>
          <div className="grid gap-4">
            {users.map((user) => (
              <Card key={user.id}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-lg">{user.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {user.email} • {user.translations} translations
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs ${
                      user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {user.role}
                    </span>
                    <Button variant="ghost" size="sm">
                      <Edit size={16} />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Analytics Section */}
      {activeSection === 'analytics' && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Analytics</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <div className="text-3xl font-bold text-primary-600 mb-2">1,234</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Users</div>
            </Card>
            <Card>
              <div className="text-3xl font-bold text-green-600 mb-2">45,678</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Translations</div>
            </Card>
            <Card>
              <div className="text-3xl font-bold text-purple-600 mb-2">89</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Active Lessons</div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}

export default Admin





