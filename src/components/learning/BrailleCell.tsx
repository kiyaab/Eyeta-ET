import React from 'react'
import { motion } from 'framer-motion'

interface BrailleCellProps {
  pattern: string // Binary pattern like "100000"
  size?: 'sm' | 'md' | 'lg'
  showLabels?: boolean
  interactive?: boolean
  onDotClick?: (dot: number) => void
}

export const BrailleCell: React.FC<BrailleCellProps> = ({
  pattern,
  size = 'md',
  showLabels = false,
  interactive = false,
  onDotClick,
}) => {
  const sizes = {
    sm: { cell: 40, dot: 6, gap: 8 },
    md: { cell: 60, dot: 8, gap: 12 },
    lg: { cell: 100, dot: 12, gap: 16 },
  }

  const { cell: cellSize, dot: dotSize, gap } = sizes[size]

  const dots = [
    { num: 1, x: gap, y: gap, pos: 0 },
    { num: 2, x: gap, y: gap * 2 + dotSize, pos: 1 },
    { num: 3, x: gap, y: gap * 3 + dotSize * 2, pos: 2 },
    { num: 4, x: gap * 2 + dotSize, y: gap, pos: 3 },
    { num: 5, x: gap * 2 + dotSize, y: gap * 2 + dotSize, pos: 4 },
    { num: 6, x: gap * 2 + dotSize, y: gap * 3 + dotSize * 2, pos: 5 },
  ]

  const isActive = (dotNum: number) => {
    const pos = dots.find((d) => d.num === dotNum)?.pos ?? -1
    return pos >= 0 && pattern[pos] === '1'
  }

  return (
    <div className="inline-block">
      <svg
        width={cellSize}
        height={cellSize * 1.5}
        viewBox={`0 0 ${cellSize} ${cellSize * 1.5}`}
        className="border-2 border-gray-300 dark:border-gray-600 rounded"
      >
        {dots.map((dot) => {
          const active = isActive(dot.num)
          return (
            <motion.circle
              key={dot.num}
              cx={dot.x}
              cy={dot.y}
              r={dotSize / 2}
              fill={active ? '#0ea5e9' : '#e5e7eb'}
              className={interactive ? 'cursor-pointer' : ''}
              whileHover={interactive ? { scale: 1.2 } : {}}
              onClick={() => interactive && onDotClick && onDotClick(dot.num)}
              initial={false}
              animate={{ fill: active ? '#0ea5e9' : '#e5e7eb' }}
            />
          )
        })}
      </svg>
      {showLabels && (
        <div className="text-xs text-center mt-1 text-gray-600 dark:text-gray-400">
          {pattern}
        </div>
      )}
    </div>
  )
}





