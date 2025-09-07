import { Suspense } from 'react'
import Header from '@/components/header'
import WorldMap from '@/components/world-map'
import NewsCard from '@/components/news-card'
import { MapPoint, Article } from '@/types'

// Mock data for development - replace with actual API calls
const mockMapPoints: MapPoint[] = [
  { lat: 39.8283, lng: -98.5795, count: 15, category: 'politics' },
  { lat: 55.3781, lng: -3.4360, count: 8, category: 'business' },
  { lat: 56.1304, lng: -106.3468, count: 6, category: 'technology' },
  { lat: -25.2744, lng: 133.7751, count: 4, category: 'science' },
  { lat: 51.1657, lng: 10.4515, count: 12, category: 'politics' },
  { lat: 46.2276, lng: 2.2137, count: 7, category: 'entertainment' },
  { lat: 36.2048, lng: 138.2529, count: 9, category: 'technology' },
  { lat: 35.8617, lng: 104.1954, count: 11, category: 'business' },
  { lat: 20.5937, lng: 78.9629, count: 5, category: 'health' },
  { lat: -14.2350, lng: -51.9253, count: 3, category: 'sports' },
]

const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Global Economic Summit Addresses Climate Change Concerns',
    slug: 'global-economic-summit-climate-change',
    location: 'United States',
    lat: 39.8283,
    lng: -98.5795,
    category: 'business',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    sourceUrl: 'https://example.com/article1',
    publishedAt: new Date('2024-01-15T10:00:00Z'),
    leftOpinion: 'Progressive economists emphasize the need for immediate government intervention and green stimulus packages.',
    rightOpinion: 'Conservative analysts argue for market-driven solutions and reduced regulation to spur innovation.',
    centristOpinion: 'A balanced approach combining public investment with private sector incentives shows the most promise.',
    aiSummary: 'World leaders gather to discuss economic strategies for addressing climate change, with diverse viewpoints on the best path forward.',
    rawContent: 'Full article content here...',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'Breakthrough in Quantum Computing Research',
    slug: 'quantum-computing-breakthrough',
    location: 'Germany',
    lat: 51.1657,
    lng: 10.4515,
    category: 'technology',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
    sourceUrl: 'https://example.com/article2',
    publishedAt: new Date('2024-01-15T09:30:00Z'),
    leftOpinion: 'Government-funded research demonstrates the value of public investment in cutting-edge technology.',
    rightOpinion: 'Private sector innovation and competition drive technological advancement more effectively.',
    centristOpinion: 'Collaboration between public institutions and private companies accelerates progress.',
    aiSummary: 'German researchers achieve significant milestone in quantum computing, potentially revolutionizing information processing.',
    rawContent: 'Full article content here...',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    title: 'New Climate Policy Framework Announced',
    slug: 'climate-policy-framework-announced',
    location: 'United Kingdom',
    lat: 55.3781,
    lng: -3.4360,
    category: 'politics',
    imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop',
    sourceUrl: 'https://example.com/article3',
    publishedAt: new Date('2024-01-15T08:45:00Z'),
    leftOpinion: 'The new framework represents a bold step toward environmental justice and sustainable development.',
    rightOpinion: 'The policy may place undue burden on businesses and slow economic growth.',
    centristOpinion: 'The framework balances environmental protection with economic considerations.',
    aiSummary: 'UK government introduces comprehensive climate policy framework aimed at achieving net-zero emissions by 2050.',
    rawContent: 'Full article content here...',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Global News Platform
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              AI-powered global news with multi-perspective analysis. Explore world events through an interactive map and discover balanced viewpoints on every story.
            </p>
          </div>

          {/* Interactive World Map */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-center text-gray-900 dark:text-white">Global News Heatmap</h2>
            <WorldMap mapPoints={mockMapPoints} />
          </div>
        </section>

        {/* Latest News Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Latest News</h2>
            <a href="/news" className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md font-medium transition-colors">
              View All News
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">Why Choose Global News Platform?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌍</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Global Coverage</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Real-time news from around the world with interactive geographic visualization.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">AI Analysis</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Multi-perspective analysis providing leftist, rightist, and centrist viewpoints on every story.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Real-time Updates</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Stay informed with breaking news and continuous updates from reliable sources worldwide.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
} 