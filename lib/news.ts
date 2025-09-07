import axios from 'axios';
import Parser from 'rss-parser';
import { NewsApiResponse, NewsApiArticle, Article } from '@/types';
import { generateMultiPerspectiveAnalysis, classifyArticleCategory } from './ai';

const parser = new Parser();
const NEWS_API_KEY = process.env.NEWS_API_KEY;
const NEWS_API_BASE_URL = process.env.NEWS_API_BASE_URL || 'https://newsapi.org/v2';

export async function fetchNewsFromAPI(
  category: string = 'general',
  country: string = 'us',
  pageSize: number = 20
): Promise<NewsApiArticle[]> {
  try {
    if (!NEWS_API_KEY) {
      throw new Error('News API key not configured');
    }

    const response = await axios.get<NewsApiResponse>(
      `${NEWS_API_BASE_URL}/top-headlines`,
      {
        params: {
          country,
          category,
          pageSize,
          apiKey: NEWS_API_KEY,
        },
      }
    );

    return response.data.articles;
  } catch (error) {
    console.error('Error fetching news from API:', error);
    return [];
  }
}

export async function fetchRSSFeed(feedUrl: string): Promise<NewsApiArticle[]> {
  try {
    const feed = await parser.parseURL(feedUrl);
    
    return feed.items.map((item: any) => ({
      source: {
        id: null,
        name: feed.title || 'RSS Feed'
      },
      author: item.creator || item.author || null,
      title: item.title || 'No Title',
      description: item.contentSnippet || item.content || null,
      url: item.link || '',
      urlToImage: item.enclosure?.url || null,
      publishedAt: item.pubDate || new Date().toISOString(),
      content: item.content || null
    }));
  } catch (error) {
    console.error('Error fetching RSS feed:', error);
    return [];
  }
}

export async function processAndEnhanceArticle(
  rawArticle: NewsApiArticle,
  location: string = 'Unknown'
): Promise<Partial<Article>> {
  try {
    // Generate AI analysis if content is available
    let aiAnalysis = null;
    let enhancedCategory = 'general';
    
    if (rawArticle.content) {
      // Get AI analysis
      aiAnalysis = await generateMultiPerspectiveAnalysis(
        rawArticle.content,
        rawArticle.title
      );
      
      // Classify article category using AI
      enhancedCategory = await classifyArticleCategory(
        rawArticle.title,
        rawArticle.content
      );
    }

    // Create slug from title
    const slug = rawArticle.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    return {
      title: aiAnalysis?.enhancedTitle || rawArticle.title,
      slug,
      location,
      category: enhancedCategory,
      imageUrl: rawArticle.urlToImage || undefined,
      sourceUrl: rawArticle.url,
      publishedAt: new Date(rawArticle.publishedAt),
      leftOpinion: aiAnalysis?.leftOpinion,
      rightOpinion: aiAnalysis?.rightOpinion,
      centristOpinion: aiAnalysis?.centristOpinion,
      aiSummary: aiAnalysis?.aiSummary,
      rawContent: rawArticle.content || rawArticle.description || '',
    };
  } catch (error) {
    console.error('Error processing article:', error);
    
    // Return basic article without AI enhancement
    const slug = rawArticle.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    return {
      title: rawArticle.title,
      slug,
      location,
      category: 'general',
      imageUrl: rawArticle.urlToImage || undefined,
      sourceUrl: rawArticle.url,
      publishedAt: new Date(rawArticle.publishedAt),
      rawContent: rawArticle.content || rawArticle.description || '',
    };
  }
}

export async function getGeolocationFromText(text: string): Promise<{ lat: number; lng: number } | null> {
  // This is a simplified geocoding function
  // In production, you'd use a proper geocoding service like Google Maps, Mapbox, or OpenStreetMap
  
  const locationKeywords: Record<string, { lat: number; lng: number }> = {
    'united states': { lat: 39.8283, lng: -98.5795 },
    'usa': { lat: 39.8283, lng: -98.5795 },
    'uk': { lat: 55.3781, lng: -3.4360 },
    'united kingdom': { lat: 55.3781, lng: -3.4360 },
    'canada': { lat: 56.1304, lng: -106.3468 },
    'australia': { lat: -25.2744, lng: 133.7751 },
    'germany': { lat: 51.1657, lng: 10.4515 },
    'france': { lat: 46.2276, lng: 2.2137 },
    'japan': { lat: 36.2048, lng: 138.2529 },
    'china': { lat: 35.8617, lng: 104.1954 },
    'india': { lat: 20.5937, lng: 78.9629 },
    'brazil': { lat: -14.2350, lng: -51.9253 },
  };

  const lowerText = text.toLowerCase();
  
  for (const [keyword, coords] of Object.entries(locationKeywords)) {
    if (lowerText.includes(keyword)) {
      return coords;
    }
  }

  return null;
} 