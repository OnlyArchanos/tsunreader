import { NextResponse } from 'next/server';
import { getPopularManga, getLatestUpdates } from '@/lib/consumet';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const section = searchParams.get('section') || 'all';
  
  try {
    switch (section) {
      case 'popular':
        return NextResponse.json(await getPopularManga());
      case 'latest':
        return NextResponse.json(await getLatestUpdates());
      case 'all':
      default: {
        const [popular, latest] = await Promise.all([
          getPopularManga(),
          getLatestUpdates()
        ]);
        
        // Return 4 sections mapped to our UI for now, reusing results since Anilist API only has popular and recent
        return NextResponse.json({ 
          popular: popular.manga?.slice(0, 12), 
          latest: latest.manga?.slice(0, 15), 
          topRated: popular.manga?.slice(8, 20), 
          recent: latest.manga?.slice(10, 22) 
        });
      }
    }
  } catch (error) {
    console.error('Trending error:', error.message);
    return NextResponse.json({ error: 'Failed to fetch trending data' }, { status: 500 });
  }
}
