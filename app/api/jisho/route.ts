import { NextRequest, NextResponse } from 'next/server';
import { processJishoResponse } from '@/lib/jisho';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const keyword = searchParams.get('keyword');

  if (!keyword || !keyword.trim()) {
    return NextResponse.json({ results: [], total: 0 });
  }

  try {
    const jishoUrl = `https://jisho.org/api/v1/search/words?keyword=${encodeURIComponent(keyword.trim())}`;
    const res = await fetch(jishoUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Accept: 'application/json',
      },
      next: { revalidate: 3600 }, // cache search results for 1 hour
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Jisho API returned status ${res.status}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    const formattedResults = await processJishoResponse(data);

    return NextResponse.json({
      results: formattedResults,
      total: formattedResults.length,
      query: keyword,
    });
  } catch (error: any) {
    console.error('Error fetching from Jisho API:', error);
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
