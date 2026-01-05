import React from 'react'

interface PlayfulIconProps {
  type: 'blocks' | 'crayon' | 'balloon' | 'toy' | 'book' | 'music' | 'art' | 'puzzle'
  className?: string
  size?: number
}

export default function PlayfulIcon({ type, className = '', size = 24 }: PlayfulIconProps) {
  const iconStyle = {
    width: size,
    height: size,
    display: 'inline-block'
  }

  switch (type) {
    case 'blocks':
      return (
        <svg style={iconStyle} className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h6v6H3V3zm8 0h6v6h-6V3zM3 11h6v6H3v-6zm8 0h6v6h-6v-6z" fill="#FF6B6B"/>
          <path d="M5 5h2v2H5V5zm8 0h2v2h-2V5zM5 13h2v2H5v-2zm8 0h2v2h-2v-2z" fill="#FFE66D"/>
        </svg>
      )
    case 'crayon':
      return (
        <svg style={iconStyle} className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.71 7.04c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.37-.39-1.02-.39-1.41 0l-1.84 1.83 3.75 3.75M3 17.25V21h3.75L17.81 9.93l-3.75-3.75L3 17.25z" fill="#4ECDC4"/>
          <circle cx="6" cy="18" r="1" fill="#FF6B6B"/>
        </svg>
      )
    case 'balloon':
      return (
        <svg style={iconStyle} className={className} viewBox="0 0 24 24" fill="currentColor">
          <ellipse cx="12" cy="8" rx="4" ry="6" fill="#FF6B6B"/>
          <path d="M12 14c0 1-1 2-1 3s1 1 1 1 1 0 1-1-1-2-1-3z" fill="#45B7D1"/>
          <path d="M11 18h2v4h-2z" fill="#96CEB4"/>
        </svg>
      )
    case 'toy':
      return (
        <svg style={iconStyle} className={className} viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="8" fill="#FFE66D"/>
          <circle cx="9" cy="10" r="1.5" fill="#333"/>
          <circle cx="15" cy="10" r="1.5" fill="#333"/>
          <path d="M8 15c1 2 3 2 4 2s3 0 4-2" stroke="#333" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          <circle cx="6" cy="8" r="2" fill="#FF6B6B"/>
          <circle cx="18" cy="8" r="2" fill="#4ECDC4"/>
        </svg>
      )
    case 'book':
      return (
        <svg style={iconStyle} className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 2c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2H6z" fill="#45B7D1"/>
          <path d="M6 4h12v2H6V4zm0 4h12v2H6V8zm0 4h8v2H6v-2z" fill="#FFF"/>
          <circle cx="16" cy="14" r="2" fill="#FF6B6B"/>
        </svg>
      )
    case 'music':
      return (
        <svg style={iconStyle} className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" fill="#96CEB4"/>
          <circle cx="10" cy="17" r="2" fill="#FF6B6B"/>
          <path d="M16 5v2h2V5h-2z" fill="#FFE66D"/>
        </svg>
      )
    case 'art':
      return (
        <svg style={iconStyle} className={className} viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10" fill="#FFE66D"/>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.19 0 2.34-.21 3.41-.6.3-.11.49-.4.49-.72 0-.43-.35-.78-.78-.78-.17 0-.33.06-.46.14-.82.29-1.69.44-2.66.44-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6c0 .97-.15 1.84-.44 2.66-.08.13-.14.29-.14.46 0 .43.35.78.78.78.32 0 .61-.19.72-.49.39-1.07.6-2.22.6-3.41C22 6.48 17.52 2 12 2z" fill="#FF6B6B"/>
          <circle cx="8.5" cy="8.5" r="1.5" fill="#4ECDC4"/>
          <circle cx="15.5" cy="8.5" r="1.5" fill="#96CEB4"/>
          <circle cx="12" cy="15.5" r="1.5" fill="#45B7D1"/>
        </svg>
      )
    case 'puzzle':
      return (
        <svg style={iconStyle} className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7 1.49 0 2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z" fill="#4ECDC4"/>
        </svg>
      )
    default:
      return null
  }
}
