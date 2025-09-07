# 🌍 Global News Platform

An AI-powered global news platform that provides multi-perspective analysis on world events, featuring an interactive world map and real-time news aggregation using **Google Gemini AI**.

## ✨ Features

- **🌍 Interactive World Map**: Visualize news distribution globally with heatmaps
- **🤖 AI-Powered Analysis**: Multi-perspective viewpoints (Leftist, Rightist, Centrist) for every article using Gemini AI
- **📰 Real-time News**: Automatic news fetching from multiple sources
- **🎨 Modern UI**: Beautiful, responsive design with dark/light mode
- **🔍 Smart Search**: Advanced filtering by category, location, and content
- **📱 Responsive Design**: Fully responsive design for all devices
- **🧠 Intelligent Categorization**: AI-powered article classification and summarization

## 🏗️ Architecture

- **Frontend**: Next.js 14 with React 18
- **Styling**: Tailwind CSS with custom design system
- **Database**: PostgreSQL with Prisma ORM
- **Maps**: Leaflet.js for interactive world map
- **AI**: **Google Gemini AI** for content analysis and multi-perspective generation
- **News Sources**: NewsAPI, RSS feeds, custom scrapers

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- NewsAPI key ([Get one here](https://newsapi.org/))
- **Google Gemini AI API key** ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd global-news-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` with your actual API keys:
   ```env
   NEWS_API_KEY=your_news_api_key_here
   GOOGLE_AI_API_KEY=your_gemini_api_key_here
   DATABASE_URL="postgresql://username:password@localhost:5432/global_news_db"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 **Your Gemini API Key**

You can use this API key for testing:
```
AIzaSyCNc32Nrw_m5XPvc_vdWvznEhIGDFFV1ks
```

**⚠️ Important**: This is a test key. For production, get your own key from [Google AI Studio](https://makersuite.google.com/app/apikey).

## 📁 Project Structure

```
global-news-platform/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── test/              # Component test page
├── components/             # React components
│   ├── header.tsx         # Navigation header
│   ├── world-map.tsx      # Interactive map
│   ├── news-card.tsx      # Article cards
│   ├── search-filters.tsx # Search and filtering
│   ├── breaking-news-banner.tsx # Breaking news alerts
│   └── theme-provider.tsx # Theme management
├── lib/                   # Utility functions
│   ├── ai.ts             # Gemini AI integration
│   ├── database.ts       # Database connection
│   └── news.ts           # News fetching
├── prisma/                # Database schema
│   └── schema.prisma     # Prisma schema
├── types/                 # TypeScript types
│   └── index.ts          # Type definitions
└── package.json           # Dependencies
```

## 🔧 Configuration

### News Sources

The platform can be configured to fetch news from:

- **NewsAPI**: Primary news source
- **RSS Feeds**: Custom RSS feed URLs
- **Custom Scrapers**: Web scraping for specific sites

### AI Analysis with Gemini

Configure AI analysis parameters in `lib/ai.ts`:

- **Model**: Gemini 1.5 Flash (fast and efficient)
- **Multi-perspective generation**: Leftist, Rightist, Centrist viewpoints
- **Article categorization**: AI-powered category classification
- **Content summarization**: Intelligent article summaries
- **SEO optimization**: Meta description generation

### Database

The PostgreSQL database stores:

- Articles with AI-enhanced content
- Multi-perspective analysis from Gemini AI
- Geographic coordinates for mapping
- Source tracking and metadata

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically on push

### Other Platforms

- **Frontend**: Vercel, Netlify, or any static hosting
- **Backend**: Railway, Render, or AWS
- **Database**: Supabase, PlanetScale, or AWS RDS

## 📊 API Endpoints

### Articles
- `GET /api/articles` - List articles with filtering
- `GET /api/articles/:slug` - Get specific article
- `POST /api/fetch-news` - Trigger news fetching

### Parameters
- `category`: Filter by news category
- `location`: Filter by geographic location
- `search`: Full-text search
- `page`: Pagination support
- `limit`: Results per page

## 🤖 Gemini AI Features

### Multi-Perspective Analysis

Every article receives three AI-generated viewpoints using Gemini:

1. **Leftist Opinion**: Progressive viewpoint with social justice focus
2. **Rightist Opinion**: Conservative viewpoint with traditional values focus
3. **Centrist Opinion**: Balanced, neutral analysis

### Content Enhancement

- **AI-generated summaries** using Gemini's understanding
- **Enhanced headlines** for better engagement
- **SEO meta descriptions** optimized for search
- **Article categorization** with intelligent classification
- **Content analysis** with context-aware processing

### Gemini AI Models Used

- **Gemini 1.5 Flash**: Fast, efficient analysis for real-time news
- **Context-aware prompts**: Optimized for news analysis
- **JSON response parsing**: Structured output for consistent results
- **Error handling**: Graceful fallbacks when AI is unavailable

## 🗺️ Map Features

### Interactive World Map

- **Heatmap Visualization**: Show news density by region
- **Category Filtering**: Color-coded by news category
- **Click Interactions**: Explore news by location
- **Responsive Design**: Works on all screen sizes

## 🔍 Search & Filtering

### Advanced Search

- **Full-text Search**: Search across titles, content, and summaries
- **Category Filtering**: Filter by AI-classified news type
- **Geographic Filtering**: Filter by country/region
- **Date Range**: Filter by publication date

## 📱 Responsive Design

### Mobile-First Approach

- Optimized for mobile devices
- Touch-friendly interactions
- Adaptive layouts
- Progressive Web App features

## 🎨 Customization

### Theme System

- Light and dark mode support
- System preference detection
- Custom color schemes
- CSS custom properties

### Component Library

- Reusable UI components
- Consistent design patterns
- Accessibility features
- Animation support

## 🚧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:studio    # Open Prisma Studio
```

### Adding New Features

1. **New Components**: Add to `components/` directory
2. **API Routes**: Create in `app/api/` directory
3. **Database Changes**: Update `prisma/schema.prisma`
4. **Types**: Add to `types/index.ts`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS
- [Prisma](https://www.prisma.io/) for database ORM
- [Leaflet](https://leafletjs.com/) for interactive maps
- [Google Gemini AI](https://ai.google.dev/) for AI capabilities

## 📞 Support

For support and questions:

- Create an issue on GitHub
- Check the documentation
- Review the code examples

---

**Built with ❤️ for global news consumption and balanced perspectives using Google Gemini AI** 