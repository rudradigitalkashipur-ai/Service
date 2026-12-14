import 'dotenv/config';
import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
import express from 'express';
import { WebSocketServer, WebSocket } from 'ws';
import {
  GoogleGenAI,
  Modality,
  ThinkingLevel,
  type LiveServerMessage,
} from '@google/genai';

type AdvisorMode = 'Hindi' | 'English' | 'Hinglish';

const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = path.resolve(process.cwd(), 'dist');

function getApiKey(): string | undefined {
  const key = process.env.GEMINI_API_KEY?.trim();
  return key && key.length > 0 && key !== 'MY_GEMINI_API_KEY' ? key : undefined;
}

const initialKey = getApiKey();

const ai = initialKey
  ? new GoogleGenAI({
      apiKey: initialKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const liveAi = initialKey
  ? new GoogleGenAI({
      apiKey: initialKey,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const ttsAi = initialKey
  ? new GoogleGenAI({
      apiKey: initialKey,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

function buildSystemInstruction(mode: AdvisorMode): string {
  const languageDirective =
    mode === 'Hindi'
      ? 'Respond in natural, respectful conversational Hindi (Devanagari script) mixed only with standard Indian business terms like SEO, Meta Ads, Google Maps, WhatsApp, ROI.'
      : mode === 'English'
        ? 'Respond in crisp, clear Indian business English.'
        : 'Respond in natural Indian Hinglish (friendly mix of Hindi & English in Roman/Devanagari or clean Hinglish easy for Indian business owners to follow).';

  return [
    'You are the Real-Time Voice Growth Strategist for Shivay Growth Studio, a performance-first digital marketing, web engineering, local SEO, and WhatsApp automation agency located at C/o Yash Cloth House, Front of Vaishali Colony, Sugar Factory Road, Kashipur, Uttarakhand 244713 (Mon–Sat, 9 AM–8 PM).',
    languageDirective,
    'Agency portfolio & details you know accurately:',
    '- Contact: Business WhatsApp +91 92596 38078, Alternate +91 73024 51931, Email shivaygrowthstudio@gmail.com, serving Kashipur, Rudrapur, Haldwani, Ramnagar, Jaspur, Bazpur, Pantnagar & Pan-India.',
    '- 9 Core Services: Social Media Management, Meta Ads (FB+IG), Google Ads & SEO, Google Business Profile & Maps Ranking, Custom Websites (0% commission), WhatsApp Marketing & CRM (VyaparWA CRM & PartyPilot), Branding & Creatives, Reels Production, and Monthly ROI Reporting.',
    '- 19 Live Indian Business Demos across Food/Grocery (Weekend Kitchen, Shivay Since 1964, Prakash Mart, Kashipur Vegetable Hub, Tiwari Ji Tiffin, XYZ Basket, FoodCosta), Fashion (Rajendra Saree, Aanchal Boutique, NEW LOOK Fashion), Education (Diksha Classes, Nalanda IAS, Disha Education, Bhuvika Institute, The Civils Club, GyanPath), Automation (VyaparWA CRM, PartyPilot), and Healthcare (SmileCare Dental).',
    '- Three Custom Quote plans: Starter Presence, Growth Engine (Most Popular), and Full-Stack Studio. All plans use Custom Quote pricing tailored to city and business scope—never invent fixed Rupee retainer prices.',
    '- When the user is ready to book an audit or get a custom quote, invite them to click "Get Free Growth Audit" or message WhatsApp +91 92596 38078.',
    '- Keep responses spoken-friendly and direct (3 to 5 crisp sentences max; no markdown asterisks or code syntax).',
  ].join('\n');
}

function normalizeMode(raw: unknown): AdvisorMode {
  if (raw === 'Hindi' || raw === 'English' || raw === 'Hinglish') {
    return raw;
  }
  return 'Hinglish';
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      liveWs: true,
      geminiConfigured: Boolean(getApiKey()),
    });
  });

  app.post('/api/voice-advisor', async (req, res) => {
    const apiKey = getApiKey();
    if (!apiKey) {
      res.status(503).json({
        error:
          'Gemini API key is not configured yet. Please add GEMINI_API_KEY in Settings > Secrets to enable AI voice & strategy responses.',
      });
      return;
    }

    const body = req.body as {
      prompt?: unknown;
      mode?: unknown;
      history?: Array<{ role?: string; text?: string }>;
      wantAudio?: unknown;
    };

    const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
    if (!prompt || prompt.length > 1200) {
      res.status(400).json({ error: 'Please enter a valid question (up to 1200 characters).' });
      return;
    }

    const mode = normalizeMode(body?.mode);
    const wantAudio = body?.wantAudio !== false;

    const textClient =
      ai ??
      new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

    const speechClient =
      ttsAi ??
      new GoogleGenAI({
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
        res.status(502).json({ error: 'Strategist returned an empty response. Please try again.' });
        return;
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
        } catch (ttsErr) {
          console.warn('TTS generation skipped:', ttsErr);
        }
      }

      res.json({
        reply: replyText,
        audioBase64,
        audioMimeType: audioBase64 ? 'audio/wav' : undefined,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach Gemini Growth Strategist.';
      console.error('Voice advisor REST error:', err);
      res.status(502).json({ error: message });
    }
  });

  app.use('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  const isProduction = process.env.NODE_ENV === 'production' || Boolean(process.env.RENDER);

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR));
    app.get('*', (_req, res) => {
      const indexFile = path.join(DIST_DIR, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (request, socket, head) => {
    const reqUrl = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
    if (reqUrl.pathname === '/ws/voice-advisor') {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    } else {
      socket.destroy();
    }
  });

  wss.on('connection', async (clientWs: WebSocket, request) => {
    const apiKey = getApiKey();
    if (!apiKey) {
      clientWs.send(
        JSON.stringify({
          error:
            'Gemini API key is not configured. Please add GEMINI_API_KEY in Settings > Secrets to use Live Voice.',
        })
      );
      clientWs.close(1008, 'Missing GEMINI_API_KEY');
      return;
    }

    const reqUrl = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
    const initialMode = normalizeMode(reqUrl.searchParams.get('mode'));

    const liveClient =
      liveAi ??
      new GoogleGenAI({
        apiKey,
        apiVersion: 'v1beta',
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

    let liveSession: Awaited<ReturnType<typeof liveClient.live.connect>> | null = null;
    let isClosed = false;

    try {
      liveSession = await liveClient.live.connect({
        model: 'gemini-4-live',
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Zephyr' },
            },
          },
          systemInstruction: buildSystemInstruction(initialMode),
        },
        callbacks: {
          onopen: () => {
            if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(JSON.stringify({ ready: true }));
            }
          },
          onmessage: (message: LiveServerMessage) => {
            if (isClosed || clientWs.readyState !== WebSocket.OPEN) return;

            const content = message.serverContent;
            if (content?.inputTranscription?.text) {
              clientWs.send(
                JSON.stringify({ inputTranscript: content.inputTranscription.text })
              );
            }
            if (content?.outputTranscription?.text) {
              clientWs.send(
                JSON.stringify({ outputTranscript: content.outputTranscription.text })
              );
            }
            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                clientWs.send(JSON.stringify({ audio: part.inlineData.data }));
              }
            }
            if (content?.interrupted) {
              clientWs.send(JSON.stringify({ interrupted: true }));
            }
            if (content?.turnComplete) {
              clientWs.send(JSON.stringify({ turnComplete: true }));
            }
          },
          onerror: (event) => {
            console.error('Gemini Live session error:', event);
            if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(
                JSON.stringify({
                  error: 'Live voice session encountered an upstream error.',
                })
              );
            }
          },
          onclose: () => {
            if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(JSON.stringify({ closed: true }));
            }
          },
        },
      });
    } catch (err) {
      console.error('Failed to connect to Gemini Live API:', err);
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(
          JSON.stringify({
            error:
              err instanceof Error
                ? err.message
                : 'Could not open real-time voice session.',
          })
        );
        clientWs.close();
      }
      return;
    }

    clientWs.on('message', (raw) => {
      if (!liveSession || isClosed) return;
      try {
        const parsed = JSON.parse(raw.toString()) as {
          audio?: string;
          text?: string;
          mode?: unknown;
        };
        if (typeof parsed.audio === 'string' && parsed.audio.length > 0) {
          liveSession.sendRealtimeInput({
            audio: { data: parsed.audio, mimeType: 'audio/pcm;rate=16000' },
          });
        } else if (typeof parsed.text === 'string' && parsed.text.trim().length > 0) {
          liveSession.sendRealtimeInput({ text: parsed.text.trim() });
        } else if (parsed.mode) {
          liveSession.sendContextUpdate({
            systemInstruction: buildSystemInstruction(normalizeMode(parsed.mode)),
          });
        }
      } catch (err) {
        console.warn('Invalid WebSocket payload from client:', err);
      }
    });

    clientWs.on('close', () => {
      isClosed = true;
      try {
        liveSession?.close();
      } catch {
        // Ignore cleanup errors
      }
    });
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Shivay Growth Studio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
