import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIAnalysis } from '@/types';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || '');

export async function generateMultiPerspectiveAnalysis(
  articleContent: string,
  articleTitle: string
): Promise<AIAnalysis> {
  try {
    if (!process.env.GOOGLE_AI_API_KEY) {
      throw new Error('Google AI API key not configured');
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `You are a political analyst and journalist. For the following article text, provide three separate summaries:

1. Leftist Opinion: Progressive viewpoint, focusing on social justice, equality, and progressive policies. Keep under 150 words.
2. Rightist Opinion: Conservative viewpoint, emphasizing traditional values, free markets, and limited government. Keep under 150 words.
3. Centrist Opinion: Neutral, balanced perspective that presents both sides fairly. Keep under 150 words.

Also provide:
- A concise AI summary (max 100 words)
- An enhanced, attention-grabbing title

Article Title: ${articleTitle}
Article Content: ${articleContent.substring(0, 3000)}

Format your response as JSON only:
{
  "leftOpinion": "leftist perspective here",
  "rightOpinion": "rightist perspective here", 
  "centristOpinion": "centrist perspective here",
  "aiSummary": "summary here",
  "enhancedTitle": "enhanced title here"
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    if (!text) {
      throw new Error('No response from Gemini AI');
    }

    // Extract JSON from response (handle cases where Gemini might add extra text)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid JSON response from Gemini AI');
    }

    const analysis = JSON.parse(jsonMatch[0]) as AIAnalysis;
    
    // Validate the response
    if (!analysis.leftOpinion || !analysis.rightOpinion || !analysis.centristOpinion || 
        !analysis.aiSummary || !analysis.enhancedTitle) {
      throw new Error('Incomplete response from Gemini AI');
    }

    return analysis;
  } catch (error) {
    console.error('Error generating AI analysis with Gemini:', error);
    
    // Fallback response
    return {
      leftOpinion: "AI analysis temporarily unavailable. Please check back later.",
      rightOpinion: "AI analysis temporarily unavailable. Please check back later.",
      centristOpinion: "AI analysis temporarily unavailable. Please check back later.",
      aiSummary: "AI analysis is currently unavailable. Please read the original article for details.",
      enhancedTitle: articleTitle,
    };
  }
}

export async function generateSEOMetaDescription(
  title: string,
  summary: string
): Promise<string> {
  try {
    if (!process.env.GOOGLE_AI_API_KEY) {
      throw new Error('Google AI API key not configured');
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Generate an SEO-friendly meta description (max 160 characters) for this article:

Title: ${title}
Summary: ${summary}

The description should be compelling, include relevant keywords, and encourage clicks. Return only the description text, no quotes or extra formatting.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const description = response.text();

    if (description && description.length <= 160) {
      return description.trim();
    } else if (description) {
      // Truncate if too long
      return description.substring(0, 157).trim() + '...';
    }

    // Fallback
    return `Read the latest news about ${title.toLowerCase()}. Stay informed with our comprehensive coverage.`;
  } catch (error) {
    console.error('Error generating SEO meta description with Gemini:', error);
    return `Read the latest news about ${title.toLowerCase()}. Stay informed with our comprehensive coverage.`;
  }
}

export async function generateArticleSummary(
  content: string,
  maxLength: number = 200
): Promise<string> {
  try {
    if (!process.env.GOOGLE_AI_API_KEY) {
      throw new Error('Google AI API key not configured');
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Summarize the following article content in ${maxLength} words or less. Focus on the key points and main story. Return only the summary text:

${content.substring(0, 2000)}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const summary = response.text();

    if (summary) {
      return summary.trim();
    }

    // Fallback
    return content.substring(0, maxLength) + (content.length > maxLength ? '...' : '');
  } catch (error) {
    console.error('Error generating article summary with Gemini:', error);
    return content.substring(0, maxLength) + (content.length > maxLength ? '...' : '');
  }
}

export async function classifyArticleCategory(
  title: string,
  content: string
): Promise<string> {
  try {
    if (!process.env.GOOGLE_AI_API_KEY) {
      throw new Error('Google AI API key not configured');
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Classify this article into one of these categories: politics, business, technology, science, sports, entertainment, health, general

Title: ${title}
Content: ${content.substring(0, 1000)}

Return only the category name, nothing else.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const category = response.text()?.trim().toLowerCase();

    // Validate category
    const validCategories = ['politics', 'business', 'technology', 'science', 'sports', 'entertainment', 'health', 'general'];
    if (category && validCategories.includes(category)) {
      return category;
    }

    return 'general';
  } catch (error) {
    console.error('Error classifying article category with Gemini:', error);
    return 'general';
  }
} 