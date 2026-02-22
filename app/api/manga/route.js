import { NextResponse } from 'next/server';
import { searchManga, getPopularManga, getLatestUpdates } from '@/lib/consumet';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action') || 'search';
  const query = searchParams.get('q') || '';
  const page = parseInt(searchParams.get('page') || '1');

  try {
    let result;
    switch (action) {
      case 'search':
        if (!query) return NextResponse.json({ manga: [] })
        result = await searchManga(query, page);
        break;
      case 'popular':
      case 'toprated': // Map to popular for consumet
        result = await getPopularManga(page);
        break;
      case 'recent':
      case 'latest':
        result = await getLatestUpdates(page);
        break;
      default:
        result = await searchManga(query, page);
    }
    return NextResponse.json(result);
  } catch (error) {
    console.error('Manga API error:', error.message);
    return NextResponse.json({ error: 'Failed to fetch manga data' }, { status: 500 });
  }
}
