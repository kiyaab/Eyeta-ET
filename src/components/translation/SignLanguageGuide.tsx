import React, { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

interface GestureInfo {
  letter: string
  description: string
  tip: string
}

const ASL_GESTURES: GestureInfo[] = [
  { letter: 'A', description: 'Fist with thumb extended to the side', tip: 'Make a fist, extend thumb outward' },
  { letter: 'B', description: 'All four fingers extended, thumb bent', tip: 'Keep fingers straight, thumb inside' },
  { letter: 'C', description: 'Curved C shape with thumb and index', tip: 'Form a C with thumb and index finger' },
  { letter: 'D', description: 'Index extended up, thumb to side', tip: 'Point index up, thumb out' },
  { letter: 'E', description: 'All fingers bent (closed fist)', tip: 'Make a tight fist' },
  { letter: 'F', description: 'Thumb and index touching, others extended', tip: 'Touch thumb to index, extend other fingers' },
  { letter: 'G', description: 'Index pointing, thumb extended', tip: 'Point index finger, thumb out' },
  { letter: 'H', description: 'Index and middle extended together', tip: 'Extend index and middle together' },
  { letter: 'I', description: 'Pinky extended, others bent', tip: 'Only pinky up, others down' },
  { letter: 'J', description: 'Pinky extended with movement', tip: 'Pinky up, then draw J in air' },
  { letter: 'K', description: 'Index and middle extended, thumb touches middle', tip: 'Index and middle up, thumb touches middle' },
  { letter: 'L', description: 'Thumb and index at right angle', tip: 'Form L shape with thumb and index' },
  { letter: 'M', description: 'Three fingers bent, thumb between', tip: 'Index, middle, ring bent, thumb between' },
  { letter: 'N', description: 'Index and middle bent, ring and pinky extended', tip: 'First two bent, last two extended' },
  { letter: 'O', description: 'All fingers curved to form O', tip: 'Touch thumb to fingers forming circle' },
  { letter: 'P', description: 'Thumb and index extended downward', tip: 'Thumb and index down, others bent' },
  { letter: 'Q', description: 'Thumb and index extended downward', tip: 'Similar to P but different angle' },
  { letter: 'R', description: 'Index and middle crossed', tip: 'Index over middle, others bent' },
  { letter: 'S', description: 'Closed fist', tip: 'Tight fist, all fingers bent' },
  { letter: 'T', description: 'Thumb between index and middle', tip: 'Thumb between first two fingers' },
  { letter: 'U', description: 'Index and middle extended together', tip: 'Index and middle together, close' },
  { letter: 'V', description: 'Index and middle extended apart (peace sign)', tip: 'Index and middle apart, peace sign' },
  { letter: 'W', description: 'Index, middle, ring extended', tip: 'Three fingers up' },
  { letter: 'X', description: 'Index bent at middle joint', tip: 'Index finger bent at middle joint' },
  { letter: 'Y', description: 'Thumb and pinky extended', tip: 'Thumb and pinky out, others bent' },
  { letter: 'Z', description: 'Index extended, then movement', tip: 'Point index, then draw Z in air' },
]

const NUMBERS: GestureInfo[] = [
  { letter: '0', description: 'All fingers extended forming circle', tip: 'Touch thumb to index forming O' },
  { letter: '1', description: 'Index extended', tip: 'Point index finger up' },
  { letter: '2', description: 'Index and middle extended', tip: 'Two fingers up' },
  { letter: '3', description: 'Index, middle, ring extended', tip: 'Three fingers up' },
  { letter: '4', description: 'All fingers except thumb extended', tip: 'Four fingers up, thumb in' },
  { letter: '5', description: 'All fingers extended', tip: 'Open hand, all fingers up' },
  { letter: '6', description: 'Thumb and pinky touching', tip: 'Touch thumb to pinky' },
  { letter: '7', description: 'Thumb touches middle', tip: 'Thumb touches middle finger' },
  { letter: '8', description: 'Thumb touches ring', tip: 'Thumb touches ring finger' },
  { letter: '9', description: 'Thumb touches index', tip: 'Thumb touches index finger' },
]

export const SignLanguageGuide: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showNumbers, setShowNumbers] = useState(false)
  const gestures = showNumbers ? NUMBERS : ASL_GESTURES

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % gestures.length)
  }

  const previous = () => {
    setCurrentIndex((prev) => (prev - 1 + gestures.length) % gestures.length)
  }

  const current = gestures[currentIndex]

  return (
    <Card className="relative">
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <X size={20} />
        </button>
      )}
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">ASL Gesture Guide</h3>
          <div className="flex space-x-2">
            <Button
              variant={!showNumbers ? 'primary' : 'outline'}
              size="sm"
              onClick={() => {
                setShowNumbers(false)
                setCurrentIndex(0)
              }}
            >
              Letters
            </Button>
            <Button
              variant={showNumbers ? 'primary' : 'outline'}
              size="sm"
              onClick={() => {
                setShowNumbers(true)
                setCurrentIndex(0)
              }}
            >
              Numbers
            </Button>
          </div>
        </div>

        <div className="text-center mb-6">
          <div className="text-6xl font-bold text-primary-600 dark:text-primary-400 mb-4">
            {current.letter}
          </div>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-2">
            {current.description}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 italic">
            💡 {current.tip}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={previous}>
            <ChevronLeft size={16} className="mr-1" />
            Previous
          </Button>
          <span className="text-sm text-gray-500">
            {currentIndex + 1} / {gestures.length}
          </span>
          <Button variant="outline" onClick={next}>
            Next
            <ChevronRight size={16} className="ml-1" />
          </Button>
        </div>
      </div>
    </Card>
  )
}



