import { NextRequest, NextResponse } from 'next/server'
import { fetchNewsFromAPI, processAndEnhanceArticle, getGeolocationFromText } from '@/lib/news'
import { prisma } from '@/lib/database'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { category = 'general', country = 'us', pageSize = 10 } = body

    // Fetch news from external API
    const rawArticles = await fetchNewsFromAPI(category, country, pageSize)
    
    if (rawArticles.length === 0) {
      return NextResponse.json({ 
        message: 'No articles fetched',
        count: 0 
      })
    }

    let processedCount = 0
    const errors: string[] = []

    // Process each article
    for (const rawArticle of rawArticles) {
      try {
        // Check if article already exists
        const existingArticle = await prisma.article.findFirst({
          where: { sourceUrl: rawArticle.url }
        })

        if (existingArticle) {
          continue // Skip if already exists
        }

        // Get location from article content
        const location = 'Unknown' // This could be enhanced with AI location detection
        const coords = await getGeolocationFromText(
          `${rawArticle.title} ${rawArticle.description || ''} ${rawArticle.content || ''}`
        )

        // Process and enhance article with AI
        const enhancedArticle = await processAndEnhanceArticle(rawArticle, location)

        // Save to database
        await prisma.article.create({
          data: {
            ...enhancedArticle,
            lat: coords?.lat,
            lng: coords?.lng,
          } as any
        })

        processedCount++
      } catch (error) {
        console.error('Error processing article:', error)
        errors.push(`Failed to process: ${rawArticle.title}`)
      }
    }

    return NextResponse.json({
      message: 'News fetch completed',
      totalFetched: rawArticles.length,
      processed: processedCount,
      errors: errors.length > 0 ? errors : undefined
    })

  } catch (error) {
    console.error('Error in fetch-news:', error)
    return NextResponse.json(
      { error: 'Failed to fetch news' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Use POST to trigger news fetching',
    endpoints: {
      'POST /api/fetch-news': 'Fetch and process news articles',
      'GET /api/articles': 'Get processed articles',
      'GET /api/articles/:slug': 'Get specific article'
    }
  })
} 