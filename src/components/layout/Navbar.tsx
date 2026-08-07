import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useStore } from '@/store/useStore'
import { Moon, Sun, Menu, X, Globe, Settings } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const { theme, setTheme, sidebarOpen, setSidebarOpen, currentLanguage, setCurrentLanguage, updatePreferences } = useStore()

  const isActive = (path: string) => location.pathname === path

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : theme === 'light' ? 'auto' : 'dark'
    setTheme(newTheme)
  }

  const languages: { code: string; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'am', name: 'አማርኛ' },
    { code: 'om', name: 'Oromoo' },
    { code: 'ti', name: 'ትግርኛ' },
    { code: 'aa', name: 'Afar' },
    { code: 'so', name: 'Soomaali' },
    { code: 'ar', name: 'العربية' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 focus-visible-ring"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
                ዕ
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                {t('app.name')}
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            <NavLink to="/" active={isActive('/')}>
              {t('nav.home')}
            </NavLink>
            <NavLink to="/translate" active={isActive('/translate')}>
              {t('nav.translate')}
            </NavLink>
            <NavLink to="/academy" active={isActive('/academy')}>
              {t('nav.academy')}
            </NavLink>
            <NavLink to="/dashboard" active={isActive('/dashboard')}>
              {t('nav.dashboard')}
            </NavLink>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            {/* Language Selector */}
            <div className="relative">
              <select
                value={currentLanguage}
                onChange={(e) => {
                  const lang = e.target.value
                  setCurrentLanguage(lang)
                  i18n.changeLanguage(lang)
                  updatePreferences({ language: lang })
                }}
                className="appearance-none bg-transparent border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1.5 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                aria-label="Select language"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
              <Globe className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none w-4 h-4 text-gray-500" />
            </div>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </Button>

            {/* Settings */}
            <Link to="/settings">
              <Button
                variant="ghost"
                size="sm"
                aria-label="Settings"
              >
                <Settings size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

interface NavLinkProps {
  to: string
  active: boolean
  children: React.ReactNode
}

const NavLink: React.FC<NavLinkProps> = ({ to, active, children }) => {
  return (
    <Link
      to={to}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors focus-visible-ring ${
        active
          ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
      }`}
    >
      {children}
    </Link>
  )
}

