import { create } from 'zustand'
import type { Language, Translation, User, UserPreferences, TranslationMode } from '@/types'

interface AppState {
  // User
  user: User | null
  setUser: (user: User | null) => void
  
  // Theme
  theme: 'light' | 'dark' | 'auto'
  setTheme: (theme: 'light' | 'dark' | 'auto') => void
  
  // Language
  currentLanguage: Language
  setCurrentLanguage: (lang: Language) => void
  
  // Translations
  translations: Translation[]
  addTranslation: (translation: Translation) => void
  deleteTranslation: (id: string) => void
  bookmarkTranslation: (id: string) => void
  
  // Current translation
  currentMode: TranslationMode
  setCurrentMode: (mode: TranslationMode) => void
  inputText: string
  setInputText: (text: string) => void
  outputText: string
  setOutputText: (text: string) => void
  sourceLanguage: Language
  setSourceLanguage: (lang: Language) => void
  targetLanguage: Language
  setTargetLanguage: (lang: Language) => void
  
  // Preferences
  preferences: UserPreferences
  updatePreferences: (prefs: Partial<UserPreferences>) => void
  
  // UI State
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  largeText: boolean
  setLargeText: (large: boolean) => void
}

const defaultPreferences: UserPreferences = {
  theme: 'auto',
  language: 'en',
  fontSize: 'normal',
  rtl: false,
  screenReader: false,
  animations: true,
}

export const useStore = create<AppState>((set) => ({
  // User
  user: null,
  setUser: (user) => set({ user }),
  
  // Theme
  theme: 'auto',
  setTheme: (theme) => {
    set({ theme })
    if (theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  },
  
  // Language
  currentLanguage: 'en',
  setCurrentLanguage: (lang) => set({ currentLanguage: lang }),
  
  // Translations
  translations: [],
  addTranslation: (translation) => set((state) => ({
    translations: [translation, ...state.translations],
  })),
  deleteTranslation: (id) => set((state) => ({
    translations: state.translations.filter((t) => t.id !== id),
  })),
  bookmarkTranslation: (id) => set((state) => ({
    translations: state.translations.map((t) =>
      t.id === id ? { ...t, isBookmarked: !t.isBookmarked } : t
    ),
  })),
  
  // Current translation
  currentMode: 'text-to-braille',
  setCurrentMode: (mode) => set({ currentMode: mode }),
  inputText: '',
  setInputText: (text) => set({ inputText: text }),
  outputText: '',
  setOutputText: (text) => set({ outputText: text }),
  sourceLanguage: 'en',
  setSourceLanguage: (lang) => set({ sourceLanguage: lang }),
  targetLanguage: 'en',
  setTargetLanguage: (lang) => set({ targetLanguage: lang }),
  
  // Preferences
  preferences: defaultPreferences,
  updatePreferences: (prefs) => set((state) => ({
    preferences: { ...state.preferences, ...prefs },
  })),
  
  // UI State
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  largeText: false,
  setLargeText: (large) => set({ largeText: large }),
}))


