import { NextRequest, NextResponse } from 'next/server';
import { translateEnglishToKorean } from '@/lib/translate';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, texts } = body;

    if (Array.isArray(texts)) {
      const translatedList = await Promise.all(
        texts.map((t: string) => translateEnglishToKorean(t))
      );
      return NextResponse.json({ translations: translatedList });
    }

    if (typeof text === 'string') {
      const translated = await translateEnglishToKorean(text);
      return NextResponse.json({ translation: translated });
    }

    return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Translation error' },
      { status: 500 }
    );
  }
}
