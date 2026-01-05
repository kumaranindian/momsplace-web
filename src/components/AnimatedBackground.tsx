'use client'

import { useEffect, useState } from 'react'

export default function AnimatedBackground() {
  const [shapes, setShapes] = useState<Array<{
    id: number
    x: number
    y: number
    size: number
    color: string
    shape: string
    animationDelay: number
  }>>([])

  useEffect(() => {
    const colors = ['#FFB6C1', '#FFE4E1', '#E6E6FA', '#F0E68C', '#98FB98', '#87CEEB', '#DDA0DD']
    const shapeTypes = ['circle', 'triangle', 'square', 'star', 'heart']
    
    const newShapes = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 30 + 20,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapeTypes[Math.floor(Math.random() * shapeTypes.length)],
      animationDelay: Math.random() * 5
    }))
    
    setShapes(newShapes)
  }, [])

  const getShapeElement = (shape: any) => {
    const baseStyle = {
      position: 'absolute' as const,
      left: `${shape.x}%`,
      top: `${shape.y}%`,
      width: `${shape.size}px`,
      height: `${shape.size}px`,
      backgroundColor: shape.color,
      opacity: 0.6,
      animation: `float 6s ease-in-out infinite`,
      animationDelay: `${shape.animationDelay}s`
    }

    switch (shape.shape) {
      case 'circle':
        return (
          <div
            key={shape.id}
            style={{
              ...baseStyle,
              borderRadius: '50%'
            }}
          />
        )
      case 'triangle':
        return (
          <div
            key={shape.id}
            style={{
              ...baseStyle,
              width: 0,
              height: 0,
              backgroundColor: 'transparent',
              borderLeft: `${shape.size / 2}px solid transparent`,
              borderRight: `${shape.size / 2}px solid transparent`,
              borderBottom: `${shape.size}px solid ${shape.color}`
            }}
          />
        )
      case 'square':
        return (
          <div
            key={shape.id}
            style={{
              ...baseStyle,
              borderRadius: '8px',
              transform: 'rotate(45deg)'
            }}
          />
        )
      case 'star':
        return (
          <div
            key={shape.id}
            style={{
              ...baseStyle,
              clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'
            }}
          />
        )
      case 'heart':
        return (
          <div
            key={shape.id}
            style={{
              ...baseStyle,
              transform: 'rotate(-45deg)',
              borderRadius: '50px 50px 0 0'
            }}
          >
            <div
              style={{
                width: `${shape.size * 0.6}px`,
                height: `${shape.size * 0.6}px`,
                backgroundColor: shape.color,
                borderRadius: '50%',
                position: 'absolute',
                left: `${shape.size * 0.2}px`,
                top: `${-shape.size * 0.3}px`
              }}
            />
            <div
              style={{
                width: `${shape.size * 0.6}px`,
                height: `${shape.size * 0.6}px`,
                backgroundColor: shape.color,
                borderRadius: '50%',
                position: 'absolute',
                right: `${shape.size * 0.2}px`,
                top: `${-shape.size * 0.3}px`
              }}
            />
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map(getShapeElement)}
    </div>
  )
}
