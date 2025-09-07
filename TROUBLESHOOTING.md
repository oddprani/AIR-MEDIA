# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### 1. TypeScript/Import Errors

**Problem**: Cannot find module errors or TypeScript compilation issues

**Solutions**:
- Run `npm install` to install all dependencies
- Ensure you're using Node.js 18+ 
- Clear TypeScript cache: `rm -rf .next && rm -rf node_modules/.cache`
- Restart your TypeScript language server in VS Code

### 2. Prisma Database Issues

**Problem**: Database connection errors or Prisma client not generated

**Solutions**:
- Run `npx prisma generate` to create the Prisma client
- Check your `.env.local` file has the correct `DATABASE_URL`
- Ensure PostgreSQL is running and accessible
- Run `npx prisma db push` to sync your schema

### 3. Gemini AI API Issues

**Problem**: Gemini AI errors or no AI analysis generated

**Solutions**:
- Verify your Gemini API key in `.env.local`: `GOOGLE_AI_API_KEY=AIzaSyCNc32Nrw_m5XPvc_vdWvznEhIGDFFV1ks`
- Check API key quotas and limits at [Google AI Studio](https://makersuite.google.com/app/apikey)
- Ensure the API key is valid and active
- Test API endpoints separately
- Check browser console for specific error messages

### 4. News API Errors

**Problem**: NewsAPI errors or no articles fetched

**Solutions**:
- Verify your NewsAPI key in `.env.local`
- Check API key quotas and limits
- Ensure keys are valid and active
- Test API endpoints separately

### 5. Build Errors

**Problem**: `npm run build` fails

**Solutions**:
- Clear build cache: `rm -rf .next`
- Check for TypeScript errors: `npm run lint`
- Ensure all dependencies are installed: `npm install`
- Check for environment variable issues

### 6. Map Not Loading

**Problem**: World map doesn't display or shows errors

**Solutions**:
- Check browser console for JavaScript errors
- Ensure Leaflet CSS is loaded
- Check if you're behind a corporate firewall blocking map tiles
- Try using a different map tile provider

### 7. Theme Not Working

**Problem**: Dark/light mode toggle doesn't work

**Solutions**:
- Ensure `next-themes` is installed: `npm install next-themes`
- Check if `ThemeProvider` is properly wrapped in layout
- Clear browser cache and cookies
- Check for JavaScript errors in console

### 8. News Not Fetching

**Problem**: No articles are displayed

**Solutions**:
- Check your NewsAPI key and quota
- Verify API endpoints are working
- Check browser network tab for failed requests
- Ensure database is connected and has data

### 9. AI Analysis Not Working

**Problem**: No multi-perspective analysis generated

**Solutions**:
- Verify Gemini API key is set correctly
- Check if articles have content for AI analysis
- Monitor browser console for AI-related errors
- Ensure Gemini API has sufficient quota
- Test with a simple article first

### 10. Performance Issues

**Problem**: Slow loading or sluggish performance

**Solutions**:
- Check for large images or assets
- Optimize database queries
- Use pagination for large datasets
- Enable Next.js optimizations
- Monitor Gemini API response times

## Development Commands

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Push database schema
npx prisma db push

# Open Prisma Studio
npx prisma studio

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## Environment Variables Checklist

Make sure your `.env.local` file contains:

```env
# Required
NEWS_API_KEY=your_news_api_key_here
GOOGLE_AI_API_KEY=AIzaSyCNc32Nrw_m5XPvc_vdWvznEhIGDFFV1ks
DATABASE_URL=your_postgresql_connection_string

# Optional
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

## Getting Help

1. **Check the console**: Browser and terminal errors often contain useful information
2. **Review logs**: Check for error messages in your development server
3. **Verify dependencies**: Ensure all packages are properly installed
4. **Check versions**: Make sure you're using compatible versions of Node.js and npm
5. **Search issues**: Check if others have encountered similar problems

## Common Error Messages

### "Module not found"
- Run `npm install`
- Check import paths
- Verify file exists

### "Cannot find type definitions"
- Install `@types/*` packages
- Check TypeScript configuration
- Restart TypeScript server

### "Database connection failed"
- Check `DATABASE_URL` in `.env.local`
- Ensure PostgreSQL is running
- Verify network connectivity

### "Gemini API key invalid"
- Check `GOOGLE_AI_API_KEY` in `.env.local`
- Verify key is active and has quota
- Test Gemini API endpoint separately

### "News API key invalid"
- Check `NEWS_API_KEY` in `.env.local`
- Verify key is active and has quota
- Test NewsAPI endpoint separately

### "AI analysis failed"
- Check Gemini API key configuration
- Verify article content is available
- Monitor API response times
- Check for rate limiting

## Gemini AI Specific Issues

### Rate Limiting
- Gemini API has rate limits per minute/hour
- Implement exponential backoff for retries
- Consider batching requests

### Content Filtering
- Gemini may filter certain content
- Ensure prompts are appropriate
- Handle filtered responses gracefully

### Response Parsing
- Gemini responses may include extra text
- Use regex to extract JSON responses
- Implement fallback parsing

### Model Availability
- Gemini 1.5 Flash is the recommended model
- Fall back to other models if needed
- Monitor model status

## Still Having Issues?

If you're still experiencing problems:

1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review [Prisma documentation](https://www.prisma.io/docs)
3. Check [Tailwind CSS documentation](https://tailwindcss.com/docs)
4. Review [Google Gemini AI documentation](https://ai.google.dev/docs)
5. Create an issue with detailed error information

Remember: Most issues can be resolved by ensuring all dependencies are properly installed and environment variables are correctly configured. 