import React from 'react'
import { useTranslation } from 'react-i18next'
import { useStore } from '@/store/useStore'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import {
  Palette,
  Globe,
  Type,
  Eye,
  Volume2,
  Keyboard,
  Bell,
  Shield,
} from 'lucide-react'

const Settings: React.FC = () => {
  const { t, i18n } = useTranslation()
  const { preferences, updatePreferences, theme, setTheme } = useStore()

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'am', name: 'አማርኛ' },
    { code: 'om', name: 'Oromoo' },
    { code: 'ti', name: 'ትግርኛ' },
    { code: 'aa', name: 'Afar' },
    { code: 'so', name: 'Soomaali' },
    { code: 'ar', name: 'العربية' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {t('nav.settings')}
        </h1>
      </div>

      {/* Appearance */}
      <Card>
        <div className="flex items-center space-x-2 mb-4">
          <Palette size={20} />
          <h2 className="text-xl font-semibold">{t('settings.appearance', 'Appearance')}</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">{t('settings.theme', 'Theme')}</label>
            <div className="flex space-x-2">
              {(['light', 'dark', 'auto'] as const).map((themeOption) => (
                <button
                  key={themeOption}
                  onClick={() => {
                    setTheme(themeOption)
                    updatePreferences({ theme: themeOption })
                  }}
                  className={`px-4 py-2 rounded-lg border transition-colors ${
                    theme === themeOption
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'
                  }`}
                >
                  {t(`settings.${themeOption}`, themeOption.charAt(0).toUpperCase() + themeOption.slice(1))}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Language */}
      <Card>
        <div className="flex items-center space-x-2 mb-4">
          <Globe size={20} />
          <h2 className="text-xl font-semibold">{t('settings.language', 'Language')}</h2>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">{t('settings.interfaceLanguage', 'Interface Language')}</label>
          <select
            value={preferences.language}
            onChange={(e) => {
              const lang = e.target.value
              updatePreferences({ language: lang })
              i18n.changeLanguage(lang)
            }}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Accessibility */}
      <Card>
        <div className="flex items-center space-x-2 mb-4">
          <Eye size={20} />
          <h2 className="text-xl font-semibold">{t('settings.accessibility', 'Accessibility')}</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">{t('settings.largeTextMode', 'Large Text Mode')}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {t('settings.increaseFontSize', 'Increase font size for better readability')}
              </div>
            </div>
            <button
              onClick={() => {
                const newSize = preferences.fontSize === 'normal' ? 'large' : 'normal'
                updatePreferences({ fontSize: newSize })
              }}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                preferences.fontSize === 'large' ? 'bg-primary-600' : 'bg-gray-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  preferences.fontSize === 'large' ? 'translate-x-6' : ''
                }`}
              />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">{t('settings.screenReaderSupport', 'Screen Reader Support')}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {t('settings.enableScreenReader', 'Enable enhanced screen reader support')}
              </div>
            </div>
            <button
              onClick={() => updatePreferences({ screenReader: !preferences.screenReader })}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                preferences.screenReader ? 'bg-primary-600' : 'bg-gray-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  preferences.screenReader ? 'translate-x-6' : ''
                }`}
              />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">{t('settings.animations', 'Animations')}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {t('settings.enableAnimations', 'Enable UI animations')}
              </div>
            </div>
            <button
              onClick={() => updatePreferences({ animations: !preferences.animations })}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                preferences.animations ? 'bg-primary-600' : 'bg-gray-300'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  preferences.animations ? 'translate-x-6' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </Card>

      {/* RTL Support */}
      <Card>
        <div className="flex items-center space-x-2 mb-4">
          <Type size={20} />
          <h2 className="text-xl font-semibold">{t('settings.textDirection', 'Text Direction')}</h2>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">{t('settings.rtlSupport', 'Right-to-Left (RTL) Support')}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {t('settings.enableRTL', 'Enable RTL layout for Arabic and other RTL languages')}
            </div>
          </div>
          <button
            onClick={() => {
              const rtl = !preferences.rtl
              updatePreferences({ rtl })
              document.documentElement.dir = rtl ? 'rtl' : 'ltr'
            }}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              preferences.rtl ? 'bg-primary-600' : 'bg-gray-300'
            }`}
          >
            <div
              className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                preferences.rtl ? 'translate-x-6' : ''
              }`}
            />
          </button>
        </div>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button size="lg">{t('settings.saveSettings', 'Save Settings')}</Button>
      </div>
    </div>
  )
}

export default Settings

