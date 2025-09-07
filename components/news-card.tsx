"use client"

import Link from 'next/link'
import Image from 'next/image'
import { Clock, MapPin, ExternalLink } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { Article } from '@/types'

interface NewsCardProps {
  article: Article
  showLocation?: boolean
  showCategory?: boolean
}

export default function NewsCard({ article, showLocation = true, showCategory = true }: NewsCardProps) {
  const categoryColors: Record<string, string> = {
    politics: 'bg-red-500 text-white',
    business: 'bg-green-500 text-white',
    technology: 'bg-blue-500 text-white',
    science: 'bg-purple-500 text-white',
    sports: 'bg-yellow-500 text-white',
    entertainment: 'bg-pink-500 text-white',
    health: 'bg-cyan-500 text-white',
    general: 'bg-gray-500 text-white',
  }

  return (
    <Link href={`/article/${article.slug}`} className="block">
      <article className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02] hover:shadow-lg group">
        <div className="space-y-4">
          {/* Image */}
          {article.imageUrl && (
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <Image
                src={article.imageUrl}
                alt={article.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          )}

          {/* Content */}
          <div className="space-y-3">
            {/* Category Badge */}
            {showCategory && (
              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryColors[article.category] || categoryColors.general}`}>
                  {article.category}
                </span>
                <ExternalLink className="h-4 w-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            )}

            {/* Title */}
            <h3 className="text-lg font-semibold leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 text-gray-900 dark:text-white">
              {article.title}
            </h3>

            {/* AI Summary */}
            {article.aiSummary && (
              <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                {article.aiSummary}
              </p>
            )}

            {/* Metadata */}
            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}</span>
                </div>
                
                {showLocation && (
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{article.location}</span>
                  </div>
                )}
              </div>

              {/* Source */}
              <span className="text-xs opacity-75">
                {article.sourceUrl ? new URL(article.sourceUrl).hostname : 'Unknown Source'}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
} 