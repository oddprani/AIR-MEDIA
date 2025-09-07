"use client"

import { useState, useEffect } from 'react'
import { AlertTriangle, X } from 'lucide-react'

interface BreakingNewsBannerProps {
  headline: string
  link?: string
  onDismiss?: () => void
}

export default function BreakingNewsBanner({ headline, link, onDismiss }: BreakingNewsBannerProps) {
  const [isVisible, setIsVisible] = useState(true)

  const handleDismiss = () => {
    setIsVisible(false)
    onDismiss?.()
  }

  if (!isVisible) return null

  return (
    <div className="bg-red-600 text-white px-4 py-3 relative">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <AlertTriangle className="h-5 w-5 animate-pulse" />
          <span className="font-semibold">BREAKING:</span>
          {link ? (
            <a 
              href={link} 
              className="hover:underline focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-600 rounded"
            >
              {headline}
            </a>
          ) : (
            <span>{headline}</span>
          )}
        </div>
        
        <button
          onClick={handleDismiss}
          className="text-white hover:text-red-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-600 rounded p-1"
          aria-label="Dismiss breaking news"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
} 