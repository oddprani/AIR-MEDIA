export interface Article {
  id: string;
  title: string;
  slug: string;
  location: string;
  lat?: number;
  lng?: number;
  category: string;
  imageUrl?: string;
  sourceUrl: string;
  publishedAt: Date;
  leftOpinion?: string;
  rightOpinion?: string;
  centristOpinion?: string;
  aiSummary?: string;
  rawContent?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface NewsSource {
  id: string;
  name: string;
  url: string;
  type: 'rss' | 'api' | 'scraper';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface NewsApiResponse {
  status: string;
  totalResults: number;
  articles: NewsApiArticle[];
}

export interface NewsApiArticle {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface AIAnalysis {
  leftOpinion: string;
  rightOpinion: string;
  centristOpinion: string;
  aiSummary: string;
  enhancedTitle: string;
}

export interface MapPoint {
  lat: number;
  lng: number;
  count: number;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface SearchFilters {
  category?: string;
  location?: string;
  dateFrom?: Date;
  dateTo?: Date;
  query?: string;
} 