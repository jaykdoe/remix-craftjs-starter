'use client'

import React, { useRef, useState, useCallback, useEffect } from 'react'
import { cn } from '~/lib/utils'

interface ResizeHandleProps {
  onResize: (delta: number) => void
  className?: string
  orientation?: 'vertical' | 'horizontal'
  min?: number
  max?: number
}

export const ResizeHandle = ({
  onResize,
  className,
  orientation = 'vertical',
  min = 200,
  max = 500
}: ResizeHandleProps) => {
  const [isDragging, setIsDragging] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const handleRef = useRef<HTMLDivElement>(null)
  const startPosRef = useRef<number>(0)

  useEffect(() => {
    if (isDragging) {
      document.body.style.cursor = orientation === 'vertical' ? 'col-resize' : 'row-resize'
      document.body.style.userSelect = 'none'
    } else {
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }

    return () => {
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
  }, [isDragging, orientation])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    setIsDragging(true)

    startPosRef.current = orientation === 'vertical' ? e.clientX : e.clientY

    const handleMouseMove = (e: MouseEvent) => {
      const currentPos = orientation === 'vertical' ? e.clientX : e.clientY
      const delta = currentPos - startPosRef.current

      onResize(delta)
    }

    const handleMouseUp = () => {
      setIsDragging(false)
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }, [onResize, orientation])

  const handleMouseEnter = () => setIsHovering(true)
  const handleMouseLeave = () => setIsHovering(false)

  return (
    <div
      ref={handleRef}
      className={cn(
        'resize-handle',
        orientation === 'vertical' ? 'w-1 h-full cursor-col-resize' : 'h-1 w-full cursor-row-resize',
        className
      )}
      onMouseDown={handleMouseDown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Visual indicator line */}
      <div className={cn(
        'absolute transition-opacity duration-200',
        orientation === 'vertical'
          ? 'inset-y-0 left-1/2 w-px -translate-x-1/2 bg-border'
          : 'inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border',
        (isDragging || isHovering) ? 'opacity-100' : 'opacity-30'
      )} />

      {/* Grip dots */}
      <div className={cn(
        'absolute transition-opacity duration-200',
        orientation === 'vertical'
          ? 'inset-y-0 left-1/2 -translate-x-1/2 flex flex-col justify-center gap-1'
          : 'inset-x-0 top-1/2 -translate-y-1/2 flex flex-row justify-center gap-1',
        (isDragging || isHovering) ? 'opacity-100' : 'opacity-0'
      )}>
        {Array.from({ length: orientation === 'vertical' ? 6 : 4 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'bg-muted-foreground/40 rounded-full',
              orientation === 'vertical' ? 'w-0.5 h-1' : 'w-1 h-0.5'
            )}
          />
        ))}
      </div>
    </div>
  )
}
