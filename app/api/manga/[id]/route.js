import { NextResponse } from 'next/server';
import { getMangaInfo } from '@/lib/consumet';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const manga = await getMangaInfo(id);
    return NextResponse.json(manga);
  } catch (error) {
    console.error('Manga detail error:', error.message);
    return NextResponse.json({ error: 'Failed to fetch manga details' }, { status: 500 });
  }
}
