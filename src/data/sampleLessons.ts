import type { Lesson } from '@/types'

export const sampleLessons: Lesson[] = [
  {
    id: 'lesson-1',
    title: 'Introduction to Braille',
    description: 'Learn the fundamentals of the Braille writing system',
    language: 'en',
    content: [
      {
        type: 'text',
        content: 'Braille is a tactile writing system used by people who are visually impaired.',
      },
      {
        type: 'interactive',
        content: 'Each Braille cell consists of six dots arranged in two columns of three dots.',
        braille: '⠿',
      },
    ],
    difficulty: 'beginner',
    estimatedTime: 15,
  },
  {
    id: 'lesson-2',
    title: 'Amharic Braille Alphabet',
    description: 'Master the Amharic Braille characters',
    language: 'am',
    content: [
      {
        type: 'text',
        content: 'አማርኛ ብራይል ስርዓት ይህንን ትምህርት ይመልከቱ።',
      },
    ],
    difficulty: 'beginner',
    estimatedTime: 30,
  },
  {
    id: 'lesson-3',
    title: 'Numbers and Punctuation',
    description: 'Learn Braille numbers and punctuation marks',
    language: 'en',
    content: [],
    difficulty: 'intermediate',
    estimatedTime: 20,
  },
]





