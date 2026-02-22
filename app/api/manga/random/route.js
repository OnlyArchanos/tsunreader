import { NextResponse } from 'next/server';
import { getRandomManga } from '@/lib/consumet';

export async function GET() {
  try {
    const manga = await getRandomManga();
    return NextResponse.json(manga);
  } catch (error) {
    console.error('Random manga error:', error.message);
    return NextResponse.json({ error: 'Failed to fetch random manga' }, { status: 500 });
  }
}
