import { NextResponse } from 'next/server';
import { generateMockPosts, SocialPost } from '@/lib/mockData';

// Cache the posts in memory for this mock session
let cachedPosts: SocialPost[] | null = null;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  
  if (!cachedPosts) {
    cachedPosts = generateMockPosts(500); // Generate 500 posts once
  }
  
  let posts = [...cachedPosts];
  
  // Filtering
  const platform = searchParams.get('platform');
  if (platform) posts = posts.filter(p => p.platform === platform);
  
  const category = searchParams.get('category');
  if (category) posts = posts.filter(p => p.category === category);
  
  const language = searchParams.get('language');
  if (language) posts = posts.filter(p => p.originalLanguage === language);
  
  const sentiment = searchParams.get('sentiment');
  if (sentiment) posts = posts.filter(p => p.sentiment === sentiment);

  const region = searchParams.get('region');
  if (region) posts = posts.filter(p => p.region === region);
  
  const q = searchParams.get('q');
  if (q) {
    const query = q.toLowerCase();
    posts = posts.filter(p => 
      p.originalContent.toLowerCase().includes(query) || 
      p.summary.toLowerCase().includes(query) ||
      p.creatorHandle.toLowerCase().includes(query)
    );
  }
  
  // Gibberish filter
  const filterGibberish = searchParams.get('filterGibberish') === 'true';
  if (filterGibberish) {
    posts = posts.filter(p => !p.isGibberish);
  }

  // Pagination (simple mock)
  const limit = parseInt(searchParams.get('limit') || '50');
  const page = parseInt(searchParams.get('page') || '1');
  const start = (page - 1) * limit;
  const paginatedPosts = posts.slice(start, start + limit);
  
  return NextResponse.json({
    total: posts.length,
    page,
    limit,
    data: paginatedPosts,
  });
}
