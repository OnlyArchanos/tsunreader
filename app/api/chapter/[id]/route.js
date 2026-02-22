import { NextResponse } from 'next/server';
import { getChapterPages } from '@/lib/consumet';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const pages = await getChapterPages(id);
    return NextResponse.json({ data: pages });
  } catch (error) {
    console.error('Chapter pages error:', error.message);
    return NextResponse.json({ error: 'Failed to fetch chapter pages' }, { status: 500 });
  }
}
