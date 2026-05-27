import { NextResponse } from 'next/server';

const LANGUAGE_MAP: Record<string, string> = {
  en: 'English',
  hi: 'Hindi',
  pa: 'Punjabi',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  ar: 'Arabic',
  zh: 'Chinese',
  ru: 'Russian',
  ja: 'Japanese'
};

export async function POST(request: Request) {
  try {
    const { text, targetLanguage } = await request.json();

    if (!text || !targetLanguage) {
      return NextResponse.json({ error: 'Missing text or targetLanguage' }, { status: 400 });
    }

    const langName = LANGUAGE_MAP[targetLanguage] || targetLanguage;

    try {
      // Attempt to use Google's free translation API
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLanguage}&dt=t&q=${encodeURIComponent(text)}`;
      const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
      
      if (res.ok) {
        const data = await res.json();
        // Google Translate returns an array of sentences. We join them.
        const translatedText = data[0].map((s: any) => s[0]).join('');
        return NextResponse.json({ translatedText, isMock: false });
      }
    } catch (e) {
      console.warn('Google Translate API failed, falling back to mock translation:', e);
    }

    // Fallback Mock translation if API fails or times out
    const mockTranslation = `[Simulated ${langName} Translation]: ${text}`;
    return NextResponse.json({ translatedText: mockTranslation, isMock: true });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
