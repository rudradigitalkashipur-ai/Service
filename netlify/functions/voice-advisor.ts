import { GoogleGenAI, ThinkingLevel } from '@google/genai';

type AdvisorMode = 'Hindi' | 'English' | 'Hinglish';

function normalizeMode(raw: unknown): AdvisorMode {
  if (raw === 'Hindi' || raw === 'English' || raw === 'Hinglish') {
    return raw;
  }
  return 'Hinglish';
}

function buildSystemInstruction(mode: AdvisorMode): string {
  const languageDirective =
    mode === 'Hindi'
      ? 'Respond in natural, respectful conversational Hindi (Devanagari script) mixed only with standard Indian business terms like SEO, Meta Ads, Google Maps, WhatsApp, ROI.'
      : mode === 'English'
        ? 'Respond in crisp, clear Indian business English.'
        : 'Respond in natural Indian Hinglish (friendly mix of Hindi & English easy for Indian business owners to follow).';

  return [
    'You are the Real-Time Voice Growth Strategist for Shivay Growth Studio, a performance-first digital marketing, web engineering, local SEO, and WhatsApp automation agency based in Kashipur, Uttarakhand, India.',
    languageDirective,
    'Keep every answer concise, practical, and tailored for real Indian local businesses:',
    '- Recommend concrete Meta/Google Ads budget splits, hyper-local 5-25 km radius targeting, Google Business Profile SEO steps, high-converting WhatsApp checkout funnels (VyaparWA CRM & PartyPilot), and 3D mobile web apps.',
    '- Compare our three service plans clearly when asked: Starter Presence, Growth Engine (Most Popular), and Full-Stack Studio. All plans use Custom Quote pricing tailored to city, business scale, and ad goals.',
    '- When ready to book an audit, invite users to click "Get Free Growth Audit" or message WhatsApp +91 92596 38078.',
    '- Keep responses spoken-friendly and direct (3 to 5 crisp sentences max; no markdown asterisks).',
  ].join('\n');
}

function jsonResponse(payload: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return jsonResponse(
      {
        error:
          'GEMINI_API_KEY is not configured in Netlify Environment Variables yet.',
      },
      503
    );
  }

  let body: {
    prompt?: unknown;
    mode?: unknown;
    history?: Array<{ role?: string; text?: string }>;
    wantAudio?: unknown;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
  if (!prompt || prompt.length > 1200) {
    return jsonResponse({ error: 'Please enter a valid question.' }, 400);
  }

  const mode = normalizeMode(body?.mode);
  const wantAudio = body?.wantAudio !== false;

  const textClient = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const speechClient = new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  try {
    const historyTurns = Array.isArray(body?.history)
      ? body.history
          .filter(
            (item) =>
              item &&
              (item.role === 'user' || item.role === 'model') &&
              typeof item.text === 'string' &&
              item.text.trim().length > 0
          )
          .slice(-6)
          .map((item) => ({
            role: item.role as 'user' | 'model',
            parts: [{ text: item.text!.trim() }],
          }))
      : [];

    const response = await textClient.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: [...historyTurns, { role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: buildSystemInstruction(mode),
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const replyText = (response.text ?? '').trim();
    if (!replyText) {
      return jsonResponse({ error: 'Empty response from strategist.' }, 502);
    }

    let audioBase64: string | undefined;
    if (wantAudio) {
      try {
        const ttsResponse = await speechClient.models.generateContent({
          model: 'gemini-3.8-flash-lite-tts',
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: replyText,
                  speechMetadata: {
                    style: 'Warm, confident Indian digital marketing growth advisor',
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Zephyr' },
              },
            },
          },
        });
        audioBase64 =
          ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      } catch {
        // Fallback silently to text-only if TTS hits quota
      }
    }

    return jsonResponse({
      reply: replyText,
      audioBase64,
      audioMimeType: audioBase64 ? 'audio/wav' : undefined,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to reach Gemini Growth Strategist.';
    return jsonResponse({ error: message }, 502);
  }
}
