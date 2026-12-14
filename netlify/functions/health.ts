export default async function handler(): Promise<Response> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const configured = Boolean(apiKey && apiKey.length > 0 && apiKey !== 'MY_GEMINI_API_KEY');

  return new Response(
    JSON.stringify({
      ok: true,
      liveWs: false,
      geminiConfigured: configured,
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
}
