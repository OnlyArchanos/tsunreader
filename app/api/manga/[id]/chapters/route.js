import { NextResponse } from 'next/server';
import { getMangaInfo } from '@/lib/consumet';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const result = await getMangaInfo(id);
    return NextResponse.json({ chapters: result.chapters }); // Return consistent mapped response
  } catch (error) {
    console.error('Chapters error:', error.message);
    return NextResponse.json({ error: 'Failed to fetch chapters' }, { status: 500 });
  }
}
