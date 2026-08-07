export type Language = 'en' | 'am' | 'om' | 'ti' | 'aa' | 'so' | 'ar' | string

export type TranslationMode = 
  | 'text-to-braille'
  | 'braille-to-text'
  | 'voice-to-braille'
  | 'speech-to-text'
  | 'image-to-braille'
  | 'file-translation'
  | 'sign-language-to-text'

export type ExportFormat = 'brf' | 'pdf' | 'txt' | 'emboss'

export interface Translation {
  id: string
  mode: TranslationMode
  input: string
  output: string
  sourceLanguage: Language
  targetLanguage: Language
  timestamp: Date
  isBookmarked?: boolean
}

export interface BrailleMapping {
  character: string
  braille: string
  language: Language
}

export interface Lesson {
  id: string
  title: string
  description: string
  language: Language
  content: LessonContent[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedTime: number
  completed?: boolean
  progress?: number
}

export interface LessonContent {
  type: 'text' | 'interactive' | 'quiz'
  content: string
  braille?: string
}

export interface Quiz {
  id: string
  lessonId: string
  questions: QuizQuestion[]
  passingScore: number
}

export interface QuizQuestion {
  id: string
  question: string
  type: 'multiple-choice' | 'true-false' | 'fill-blank'
  options?: string[]
  correctAnswer: string | number
  explanation?: string
}

export interface User {
  id: string
  name: string
  email: string
  role: 'user' | 'admin'
  preferences: UserPreferences
  stats: UserStats
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto'
  language: Language
  fontSize: 'normal' | 'large'
  rtl: boolean
  screenReader: boolean
  animations: boolean
}

export interface UserStats {
  translationsCount: number
  lessonsCompleted: number
  badges: string[]
  certificates: string[]
  streak: number
}

export interface FileUpload {
  id: string
  file: File
  type: 'pdf' | 'docx' | 'txt' | 'image'
  status: 'pending' | 'processing' | 'completed' | 'error'
  result?: string
}


