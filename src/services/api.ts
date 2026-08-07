// Mock API service for development
// In production, replace with actual API calls

import type { Translation, Lesson, User, UserStats } from '@/types'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

class ApiService {
  private delay(ms: number = 500): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  // Translations
  async getTranslations(): Promise<Translation[]> {
    await this.delay()
    const stored = localStorage.getItem('translations')
    return stored ? JSON.parse(stored) : []
  }

  async saveTranslation(translation: Translation): Promise<Translation> {
    await this.delay()
    const translations = await this.getTranslations()
    translations.unshift(translation)
    localStorage.setItem('translations', JSON.stringify(translations))
    return translation
  }

  async deleteTranslation(id: string): Promise<void> {
    await this.delay()
    const translations = await this.getTranslations()
    const filtered = translations.filter((t: Translation) => t.id !== id)
    localStorage.setItem('translations', JSON.stringify(filtered))
  }

  // Lessons
  async getLessons(language?: string): Promise<Lesson[]> {
    await this.delay()
    // Mock lessons data
    return [
      {
        id: '1',
        title: 'Introduction to Braille',
        description: 'Learn the basics of Braille system',
        language: 'en',
        content: [],
        difficulty: 'beginner',
        estimatedTime: 15,
      },
    ]
  }

  async getLesson(id: string): Promise<Lesson> {
    await this.delay()
    const lessons = await this.getLessons()
    return lessons.find((l) => l.id === id) || lessons[0]
  }

  // User
  async getCurrentUser(): Promise<User | null> {
    await this.delay()
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  }

  async updateUser(user: Partial<User>): Promise<User> {
    await this.delay()
    const current = await this.getCurrentUser()
    const updated = { ...current, ...user }
    localStorage.setItem('user', JSON.stringify(updated))
    return updated as User
  }

  async getUserStats(): Promise<UserStats> {
    await this.delay()
    return {
      translationsCount: 0,
      lessonsCompleted: 0,
      badges: [],
      certificates: [],
      streak: 0,
    }
  }

  // Voice/Speech
  async transcribeAudio(audioBlob: Blob): Promise<string> {
    await this.delay(1000)
    // Mock transcription - in production, use Web Speech API or external service
    return 'This is a mock transcription of the audio.'
  }

  // OCR
  async extractTextFromImage(imageBlob: Blob): Promise<string> {
    await this.delay(2000)
    // Mock OCR - in production, use Tesseract.js or external service
    return 'This is mock text extracted from the image.'
  }
}

export const apiService = new ApiService()





