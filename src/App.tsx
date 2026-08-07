import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { useStore } from './store/useStore'
import { Navbar } from './components/layout/Navbar'
import { Sidebar } from './components/layout/Sidebar'
import Home from './pages/Home'
import Translate from './pages/Translate'
import Academy from './pages/Academy'
import LessonView from './pages/LessonView'
import AlphabetLearning from './pages/AlphabetLearning'
import Dashboard from './pages/Dashboard'
import Admin from './pages/Admin'
import Settings from './pages/Settings'

function App() {
  const { i18n } = useTranslation()
  const { theme, setTheme, preferences, setCurrentLanguage } = useStore()

  // Sync language from preferences on mount
  useEffect(() => {
    if (preferences.language) {
      i18n.changeLanguage(preferences.language)
      setCurrentLanguage(preferences.language)
    }
  }, []) // Only run on mount

  // Sync language when preferences change
  useEffect(() => {
    if (preferences.language && i18n.language !== preferences.language) {
      i18n.changeLanguage(preferences.language)
      setCurrentLanguage(preferences.language)
    }
  }, [preferences.language, i18n, setCurrentLanguage])

  useEffect(() => {
    // Apply theme on mount
    const currentTheme = preferences.theme === 'auto'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : preferences.theme

    if (currentTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e: MediaQueryListEvent) => {
      if (preferences.theme === 'auto') {
        if (e.matches) {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [preferences.theme])

  useEffect(() => {
    // Apply RTL if needed
    const rtlLanguages = ['ar', 'he', 'fa']
    const currentLang = preferences.language || 'en'
    if (rtlLanguages.includes(currentLang)) {
      document.documentElement.dir = 'rtl'
    } else {
      document.documentElement.dir = 'ltr'
    }
  }, [preferences.language])

  useEffect(() => {
    // Apply large text mode
    if (preferences.fontSize === 'large') {
      document.documentElement.classList.add('large-text')
    } else {
      document.documentElement.classList.remove('large-text')
    }
  }, [preferences.fontSize])

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
        <Navbar />
        <Sidebar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/translate" element={<Translate />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/lesson/:id" element={<LessonView />} />
            <Route path="/alphabet/:lang" element={<AlphabetLearning />} />
            <Route path="/alphabet" element={<AlphabetLearning />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: 'var(--toast-bg)',
              color: 'var(--toast-color)',
            },
          }}
        />
      </div>
    </BrowserRouter>
  )
}

export default App

