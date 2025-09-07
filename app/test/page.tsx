import Header from '@/components/header'
import WorldMap from '@/components/world-map'
import NewsCard from '@/components/news-card'
import SearchFilters from '@/components/search-filters'
import BreakingNewsBanner from '@/components/breaking-news-banner'
import { MapPoint, Article, Category } from '@/types'

// Test data
const testMapPoints: MapPoint[] = [
  { lat: 39.8283, lng: -98.5795, count: 5, category: 'politics' },
  { lat: 51.1657, lng: 10.4515, count: 3, category: 'technology' },
]

const testArticles: Article[] = [
  {
    id: 'test1',
    title: 'Test Article - AI Breakthrough',
    slug: 'test-article-ai-breakthrough',
    location: 'Test Location',
    category: 'technology',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop',
    sourceUrl: 'https://example.com/test',
    publishedAt: new Date(),
    aiSummary: 'This is a test article to verify the component is working correctly.',
    rawContent: 'Test content',
    createdAt: new Date(),
    updatedAt: new Date(),
  }
]

const testCategories: Category[] = [
  { id: 'politics', name: 'Politics', color: 'bg-red-500', icon: '🏛️' },
  { id: 'technology', name: 'Technology', color: 'bg-blue-500', icon: '💻' },
]

export default function TestPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Component Test Page</h1>
        
        {/* Breaking News Banner */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Breaking News Banner</h2>
          <BreakingNewsBanner 
            headline="Test Breaking News - All Components Working!" 
            link="/test"
          />
        </section>

        {/* Search Filters */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Search Filters</h2>
          <SearchFilters 
            categories={testCategories}
            onSearch={(filters) => console.log('Search filters:', filters)}
          />
        </section>

        {/* World Map */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">World Map</h2>
          <WorldMap mapPoints={testMapPoints} />
        </section>

        {/* News Cards */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">News Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        {/* Status */}
        <section className="p-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-2 text-green-800 dark:text-green-200">✅ All Components Working!</h2>
          <p className="text-green-700 dark:text-green-300">
            If you can see this page without errors, all components are functioning correctly.
            The CSS variable issues have been resolved by using standard Tailwind classes.
          </p>
        </section>
      </main>
    </div>
  )
} 