import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Loader2,
  Mic,
  MicOff,
  Send,
  Volume2,
} from 'lucide-react';
import { Language, WHATSAPP_NUMBER, buildWhatsAppUrl } from '../data/studioData';

export type AdvisorMode = 'Hindi' | 'English' | 'Hinglish';

interface TranscriptEntry {
  id: string;
  role: 'user' | 'advisor';
  text: string;
}

interface VoiceAdvisorCardProps {
  language: Language;
  activationSignal: number;
  onBookAudit: () => void;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const IDLE_BARS = [
  0.34, 0.24, 0.48, 0.62, 0.3, 0.78, 0.96, 0.52, 0.7, 0.4, 0.88, 0.6, 0.36,
  0.72, 0.44, 0.56, 0.28, 0.42,
];

const QUICK_TOPICS: {
  labelEn: string;
  labelHi: string;
  promptEn: string;
  promptHi: string;
}[] = [
  {
    labelEn: 'Meta Ads Budget',
    labelHi: 'Meta Ads बजट',
    promptEn: 'How should a local business split its monthly Meta & Google Ads budget?',
    promptHi: 'एक लोकल बिज़नेस को Meta और Google Ads बजट कैसे बाँटना चाहिए?',
  },
  {
    labelEn: 'Google Maps SEO',
    labelHi: 'Google Maps रैंकिंग',
    promptEn: 'How can my shop rank in the top 3 on Google Maps in my city?',
    promptHi: 'मेरी दुकान शहर में Google Maps पर टॉप 3 में कैसे रैंक कर सकती है?',
  },
  {
    labelEn: 'Compare Plans',
    labelHi: 'प्लान तुलना',
    promptEn: 'Compare Starter Presence, Growth Engine, and Full-Stack Studio plans for me.',
    promptHi: 'Starter Presence, Growth Engine और Full-Stack Studio प्लान में क्या अंतर है?',
  },
];

function resampleFloat32(input: Float32Array, fromRate: number, toRate: number): Float32Array {
  if (fromRate === toRate || fromRate <= 0) return input;
  const ratio = fromRate / toRate;
  const newLength = Math.max(1, Math.round(input.length / ratio));
  const output = new Float32Array(newLength);
  for (let i = 0; i < newLength; i += 1) {
    const idx = i * ratio;
    const low = Math.floor(idx);
    const high = Math.min(low + 1, input.length - 1);
    const frac = idx - low;
    output[i] = input[low] * (1 - frac) + input[high] * frac;
  }
  return output;
}

function createSafeAudioContext(preferredRate: number): AudioContext {
  try {
    return new AudioContext({ sampleRate: preferredRate });
  } catch {
    return new AudioContext();
  }
}

function float32ToPcm16Base64(float32: Float32Array, inputRate = 16000): string {
  const resampled = resampleFloat32(float32, inputRate, 16000);
  const int16 = new Int16Array(resampled.length);
  for (let i = 0; i < resampled.length; i += 1) {
    const s = Math.max(-1, Math.min(1, resampled[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  const bytes = new Uint8Array(int16.buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToInt16(base64: string): Int16Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Int16Array(bytes.buffer);
}

function getStaticHostReply(query: string, mode: AdvisorMode): string {
  const q = query.trim().toLowerCase();

  const isGreeting =
    /^(hi|hii+|hello|hey|namaste|namaskar|हेलो|नमस्ते|नमस्कार|हाय|प्रणाम)(\s|[!?.।])*$/i.test(
      q
    ) ||
    q.includes('kaise ho') ||
    q.includes('kya haal');

  if (isGreeting) {
    if (mode === 'Hindi') {
      return 'नमस्ते! शिवे ग्रोथ स्टूडियो के वॉइस स्ट्रैटेजिस्ट में आपका स्वागत है। बताइए आपका बिज़नेस किस बारे में है? आप मुझसे Meta/Google Ads बजट, Google Maps रैंकिंग, कस्टम वेबसाइट या WhatsApp ऑटोमेशन के बारे में पूछ सकते हैं।';
    }
    if (mode === 'English') {
      return 'Namaste and welcome to Shivay Growth Studio! Tell me about your business—you can ask me about Meta or Google Ads budgets, Google Maps ranking, custom 3D websites, or WhatsApp automation.';
    }
    return 'Namaste! Shivay Growth Studio mein aapka swagat hai. Batayein aapka business kya hai—aap Meta/Google Ads budget, Google Maps ranking, custom website ya WhatsApp automation ke baare mein pooch sakte hain!';
  }

  if (q.includes('map') || q.includes('seo') || q.includes('रैंकिंग') || q.includes('गूगल')) {
    if (mode === 'Hindi') {
      return 'गूगल मैप्स में टॉप 3 रैंकिंग के लिए सही कैटेगरी, शहर के कीवर्ड, साप्ताहिक फोटो व ऑफर अपडेट और ग्राहकों से वेरिफ़ाइड रिव्यू ज़रूरी हैं। हमारा Starter Presence और Growth Engine प्लान 90 दिनों में लोकल कॉल्स बढ़ाने के लिए कस्टमाइज़ किया जाता है।';
    }
    if (mode === 'English') {
      return 'To rank in the top 3 on Google Maps across your city, optimize your primary business category, upload weekly photos and offers, and collect steady customer reviews. Our Starter Presence and Growth Engine plans handle full local SEO with Custom Quote pricing.';
    }
    return 'Google Maps mein top 3 ranking ke liye sahi business category, city keywords, weekly photos/offers aur verified customer reviews sabse important hain. Hamara Starter Presence aur Growth Engine plan 90 days mein direct map calls badhane ke liye design kiya gaya hai.';
  }

  if (
    q.includes('plan') ||
    q.includes('price') ||
    q.includes('cost') ||
    q.includes('quote') ||
    q.includes('compare') ||
    q.includes('kitna') ||
    q.includes('प्लान') ||
    q.includes('तुलना') ||
    q.includes('कितना')
  ) {
    if (mode === 'Hindi') {
      return 'हमारे पास तीन कस्टम प्लान हैं: Starter Presence लोकल Google Maps व रील्स शुरुआत के लिए, Growth Engine कस्टम वेबसाइट + Meta/Google Ads + WhatsApp बॉट के लिए, और Full-Stack Studio कस्टम CRM व UPI पेमेंट रिमाइंडर के लिए। सभी प्लान आपके बजट के अनुसार Custom Quote पर तैयार होते हैं।';
    }
    if (mode === 'English') {
      return 'We offer three Custom Quote plans: Starter Presence for Google Maps and reels foundation, Growth Engine for a bilingual website plus local ads and WhatsApp bot, and Full-Stack Studio for custom web apps, CRM, and automated UPI reminders.';
    }
    return 'Hamare 3 Custom Quote plans hain: Starter Presence (Google Maps aur Reels foundation), Growth Engine (Most Popular: bilingual website + local Meta/Google Ads + WhatsApp bot), aur Full-Stack Studio (custom web app, CRM aur automated UPI payment reminders).';
  }

  if (
    q.includes('whatsapp') ||
    q.includes('automation') ||
    q.includes('bakery') ||
    q.includes('cake') ||
    q.includes('partypilot') ||
    q.includes('vyapar') ||
    q.includes('ऑटोमेशन') ||
    q.includes('बेकरी')
  ) {
    if (mode === 'Hindi') {
      return 'हमारा VyaparWA CRM और PartyPilot सिस्टम 24×7 ऑटोमेटेड रेट-लिस्ट जवाब, कस्टम केक व ऑर्डर बुकिंग और UPI पेमेंट रिमाइंडर भेजता है, जिससे हर हफ्ते 14+ घंटे की बचत होती है।';
    }
    if (mode === 'English') {
      return 'Our VyaparWA CRM and PartyPilot automation workflows send 24/7 digital catalogues, capture custom cake or shop orders neatly on WhatsApp, and automate UPI fee reminders—saving 14+ hours weekly.';
    }
    return 'Hamara VyaparWA CRM aur PartyPilot automation 24/7 digital catalogue replies, custom cake/shop order booking aur automated UPI payment reminders handle karta hai—jisse har hafte 14+ hours ki bachat hoti hai.';
  }

  if (
    q.includes('website') ||
    q.includes('web') ||
    q.includes('site') ||
    q.includes('app') ||
    q.includes('3d') ||
    q.includes('वेबसाइट')
  ) {
    if (mode === 'Hindi') {
      return 'हम 0% कमीशन वाली तेज़ 3D मोबाइल-फ़्रेंडली द्विभाषी वेबसाइट और ऑर्डरिंग पोर्टल बनाते हैं—जहाँ से ग्राहक बिना किसी ऐप शुल्क के सीधे आपके WhatsApp पर ऑर्डर या बुकिंग भेजते हैं।';
    }
    if (mode === 'English') {
      return 'We build sub-second, mobile-first bilingual websites and 3D digital storefronts with 0% commission—sending structured carts and enquiries straight to your WhatsApp.';
    }
    return 'Hum 0% commission wali fast 3D mobile-friendly bilingual websites aur digital storefronts banate hain, jahan se customers bina kisi app fee ke seedhe aapke WhatsApp par order aur booking bhej sakte hain.';
  }

  if (q.includes('reel') || q.includes('instagram') || q.includes('video') || q.includes('रील')) {
    if (mode === 'Hindi') {
      return 'हम भारतीय त्योहारों और लोकल भाषा (हिंदी + अंग्रेज़ी) में हाई-कन्वर्टिंग Instagram Reels और Click-to-WhatsApp विज्ञापन बनाते हैं जो सिर्फ व्यूज़ नहीं बल्कि दुकान पर असली ग्राहक लाते हैं।';
    }
    if (mode === 'English') {
      return 'We script and run high-converting Hindi and English Instagram Reels paired with 5–25 km hyper-local Click-to-WhatsApp ads designed to drive walk-ins and enquiries.';
    }
    return 'Hum local Hindi-English Instagram Reels aur 5-25 km radius Click-to-WhatsApp ads chalate hain jo sirf views nahi balki aapki dukaan aur business par real enquiries aur walk-ins laate hain.';
  }

  if (
    q.includes('address') ||
    q.includes('location') ||
    q.includes('contact') ||
    q.includes('phone') ||
    q.includes('number') ||
    q.includes('kahan') ||
    q.includes('पता') ||
    q.includes('नंबर') ||
    q.includes('काशीपुर')
  ) {
    if (mode === 'Hindi') {
      return 'हमारा ऑफिस पता है: C/o Yash Cloth House, Front of Vaishali Colony, Sugar Factory Road, Kashipur, Uttarakhand 244713। आप +91 92596 38078 या +91 73024 51931 पर सोमवार से शनिवार सुबह 9 से रात 8 बजे तक कॉल या WhatsApp कर सकते हैं।';
    }
    if (mode === 'English') {
      return 'Our studio desk is located at C/o Yash Cloth House, Front of Vaishali Colony, Sugar Factory Road, Kashipur, Uttarakhand 244713. Call or WhatsApp +91 92596 38078 or +91 73024 51931 (Mon–Sat, 9 AM to 8 PM), or email shivaygrowthstudio@gmail.com.';
    }
    return 'Hamara studio office Kashipur, Uttarakhand (C/o Yash Cloth House, Front of Vaishali Colony, Sugar Factory Road, 244713) par hai. Aap Mon–Sat subah 9 se raat 8 baje tak +91 92596 38078 ya +91 73024 51931 par call/WhatsApp kar sakte hain.';
  }

  if (
    q.includes('service') ||
    q.includes('demo') ||
    q.includes('kya karte') ||
    q.includes('सेवा') ||
    q.includes('डेमो')
  ) {
    if (mode === 'Hindi') {
      return 'हम 9 डिजिटल मार्केटिंग सेवाएं देते हैं: सोशल मीडिया मैनेजमेंट, Meta Ads, Google Ads व SEO, Google Business Profile, कस्टम वेबसाइट (19 लाइव इंडस्ट्री डेमो के साथ), WhatsApp ऑटोमेशन बॉट, ब्रांडिंग, रील्स प्रोडक्शन और मासिक रिपोर्टिंग।';
    }
    if (mode === 'English') {
      return 'We provide 9 complete services: Social Media Management, Meta Ads, Google Ads & SEO, Google Business Profile, Custom Websites (with 19 live Indian industry demos), WhatsApp Automation CRM, Branding, Reels Production, and Monthly ROI Reporting.';
    }
    return 'Hum 9 complete digital growth services dete hain: Social Media Management, Meta Ads, Google Ads & SEO, Google Maps Ranking, Custom Websites (19 live Indian demos ke saath), WhatsApp Automation CRM, Branding, Reels Production aur Monthly Reporting.';
  }

  if (
    q.includes('ad') ||
    q.includes('budget') ||
    q.includes('roi') ||
    q.includes('meta') ||
    q.includes('बजट') ||
    q.includes('विज्ञापन')
  ) {
    if (mode === 'Hindi') {
      return 'लोकल बिज़नेस में बेहतरीन ROI के लिए करीब 60% बजट 5–25 किमी लोकल एरिया Meta/Instagram रील्स पर और 40% Google सर्च व Maps पर लगाएं। कस्टम प्लान के लिए "Get Free Growth Audit" पर क्लिक करें या WhatsApp +91 92596 38078 पर बात करें।';
    }
    if (mode === 'English') {
      return 'For strong local ROI in Indian cities, split roughly 60% of your ad budget into 5–25 km Meta Reels & Click-to-WhatsApp ads and 40% into high-intent Google Search & Maps. Click "Get Free Growth Audit" for a custom plan.';
    }
    return 'Local business mein best ROI ke liye lagbhag 60% budget 5-25 km hyper-local Meta Reels aur Click-to-WhatsApp ads par aur 40% Google Search & Maps par lagayein. Custom plan ke liye "Get Free Growth Audit" par click karein ya WhatsApp +91 92596 38078 par message karein.';
  }

  if (mode === 'Hindi') {
    return 'बहुत अच्छा! हम रेस्टोरेंट, बेकरी, साड़ी शोरूम, कोचिंग और क्लिनिक के लिए कस्टम वेबसाइट, Meta/Google Ads और WhatsApp ऑटोमेशन बनाते हैं। आप बजट, SEO या प्लान में से किस पर बात करना चाहेंगे?';
  }
  if (mode === 'English') {
    return 'Great question! Shivay Growth Studio builds bilingual websites, local Meta/Google ad funnels, Google Maps SEO, and WhatsApp automation for Indian businesses. Which service or budget goal would you like to plan first?';
  }
  return 'Bahut badhiya! Shivay Growth Studio local Indian businesses ke liye custom websites, Meta/Google Ads, Google Maps SEO aur WhatsApp automation banata hai. Aap kis service ya business goal ke baare mein jaanna chahenge?';
}

export function VoiceAdvisorCard({
  language,
  activationSignal,
  onBookAudit,
}: VoiceAdvisorCardProps) {
  const [mode, setMode] = useState<AdvisorMode>('Hinglish');
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAskingText, setIsAskingText] = useState(false);
  const [bars, setBars] = useState<number[]>(IDLE_BARS);
  const [textQuestion, setTextQuestion] = useState('');
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [backendCaps, setBackendCaps] = useState<{
    checked: boolean;
    hasBackend: boolean;
    liveWs: boolean;
    geminiConfigured: boolean;
  }>({ checked: false, hasBackend: true, liveWs: true, geminiConfigured: true });

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const isLiveRef = useRef<boolean>(false);
  const modeRef = useRef<AdvisorMode>(mode);
  const textInputRef = useRef<HTMLInputElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const levelRef = useRef<number>(0);
  const prevSignalRef = useRef<number>(activationSignal);

  useEffect(() => {
    let cancelled = false;
    fetch('./api/health')
      .then(async (res) => {
        const contentType = res.headers.get('content-type') ?? '';
        if (!res.ok || !contentType.includes('application/json')) {
          if (!cancelled) {
            setBackendCaps({
              checked: true,
              hasBackend: false,
              liveWs: false,
              geminiConfigured: false,
            });
          }
          return;
        }
        const data = (await res.json()) as {
          ok?: boolean;
          liveWs?: boolean;
          geminiConfigured?: boolean;
        };
        if (!cancelled) {
          setBackendCaps({
            checked: true,
            hasBackend: Boolean(data.ok),
            liveWs: Boolean(data.liveWs),
            geminiConfigured: Boolean(data.geminiConfigured),
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setBackendCaps({
            checked: true,
            hasBackend: false,
            liveWs: false,
            geminiConfigured: false,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    modeRef.current = mode;
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ mode }));
    }
  }, [mode]);

  const stopScheduledAudio = useCallback(() => {
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // Already stopped
      }
    });
    activeSourcesRef.current.clear();
    nextStartTimeRef.current = 0;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const stopWaveLoop = useCallback(() => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    levelRef.current = 0;
    setBars(IDLE_BARS);
  }, []);

  const startWaveLoop = useCallback(() => {
    if (animFrameRef.current !== null) return;
    let tick = 0;
    const renderFrame = () => {
      tick += 0.14;
      const energy = levelRef.current;
      setBars(
        IDLE_BARS.map((base, idx) => {
          const wave = Math.sin(tick + idx * 0.55) * 0.5 + 0.5;
          const boosted = base * 0.45 + wave * (0.28 + Math.min(0.65, energy * 1.4));
          return Math.max(0.18, Math.min(1, boosted));
        })
      );
      levelRef.current = Math.max(0.08, levelRef.current * 0.9);
      animFrameRef.current = requestAnimationFrame(renderFrame);
    };
    animFrameRef.current = requestAnimationFrame(renderFrame);
  }, []);

  const cleanupLiveSession = useCallback(() => {
    isLiveRef.current = false;
    setIsLiveActive(false);
    setIsConnecting(false);
    stopScheduledAudio();
    stopWaveLoop();

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      recognitionRef.current = null;
    }

    if (processorRef.current) {
      processorRef.current.onaudioprocess = null;
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore
      }
      processorRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (inputCtxRef.current) {
      inputCtxRef.current.close().catch(() => {});
      inputCtxRef.current = null;
    }

    if (outputCtxRef.current) {
      outputCtxRef.current.close().catch(() => {});
      outputCtxRef.current = null;
    }

    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // Ignore
      }
      wsRef.current = null;
    }
  }, [stopScheduledAudio, stopWaveLoop]);

  useEffect(() => {
    return () => {
      cleanupLiveSession();
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
    };
  }, [cleanupLiveSession]);

  const appendTranscript = useCallback((role: 'user' | 'advisor', chunkText: string) => {
    const clean = chunkText.trim();
    if (!clean) return;
    setTranscript((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.role === role) {
        const separator = last.text.endsWith(' ') || clean.startsWith(' ') ? '' : ' ';
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...last,
          text: `${last.text}${separator}${clean}`.trim(),
        };
        return updated;
      }
      return [
        ...prev.slice(-7),
        { id: `${Date.now()}-${Math.random()}`, role, text: clean },
      ];
    });
  }, []);

  const speakBrowserVoice = useCallback(
    (text: string, targetMode: AdvisorMode) => {
      if (!('speechSynthesis' in window)) {
        stopWaveLoop();
        setStatusMessage(null);
        return;
      }
      window.speechSynthesis.cancel();
      const hasHindiScript = /[\u0900-\u097F]/.test(text);
      const preferredLang = hasHindiScript || targetMode === 'Hindi' ? 'hi-IN' : 'en-IN';
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = preferredLang;

      const voices = window.speechSynthesis.getVoices();
      const matchedVoice =
        voices.find((v) => v.lang.toLowerCase() === preferredLang.toLowerCase()) ||
        voices.find((v) =>
          v.lang.toLowerCase().startsWith(preferredLang.slice(0, 2).toLowerCase())
        );
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.rate = 0.98;
      setIsSpeaking(true);
      startWaveLoop();
      levelRef.current = 0.65;
      utterance.onend = () => {
        setIsSpeaking(false);
        stopWaveLoop();
        setStatusMessage(null);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        stopWaveLoop();
        setStatusMessage(null);
      };
      window.speechSynthesis.speak(utterance);
    },
    [startWaveLoop, stopWaveLoop]
  );

  const playPcm24kChunk = useCallback((base64Audio: string) => {
    const ctx = outputCtxRef.current;
    if (!ctx) return;

    const int16 = base64ToInt16(base64Audio);
    if (int16.length === 0) return;

    const float32 = new Float32Array(int16.length);
    let sumSq = 0;
    for (let i = 0; i < int16.length; i += 1) {
      const sample = int16[i] / 32768;
      float32[i] = sample;
      sumSq += sample * sample;
    }
    const rms = Math.sqrt(sumSq / int16.length);
    levelRef.current = Math.max(levelRef.current, Math.min(1, rms * 4.5));

    const buffer = ctx.createBuffer(1, float32.length, 24000);
    buffer.copyToChannel(float32, 0);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);

    const now = ctx.currentTime;
    const startAt = Math.max(now + 0.02, nextStartTimeRef.current);
    nextStartTimeRef.current = startAt + buffer.duration;

    activeSourcesRef.current.add(source);
    setIsSpeaking(true);

    source.onended = () => {
      activeSourcesRef.current.delete(source);
      if (activeSourcesRef.current.size === 0) {
        setIsSpeaking(false);
      }
    };

    source.start(startAt);
  }, []);

  const handleAskText = useCallback(
    async (promptOverride?: string) => {
      const query = (promptOverride ?? textQuestion).trim();
      if (!query || isAskingText) return;

      if (!promptOverride) {
        setTextQuestion('');
      }
      setErrorMessage(null);
      appendTranscript('user', query);

      if (isLiveRef.current && wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({ text: query }));
        return;
      }

      if (backendCaps.checked && (!backendCaps.hasBackend || !backendCaps.geminiConfigured)) {
        const replyText = getStaticHostReply(query, modeRef.current);
        appendTranscript('advisor', replyText);
        if (!backendCaps.geminiConfigured && backendCaps.hasBackend) {
          setStatusMessage(
            language === 'hi'
              ? 'ब्राउज़र वॉइस मोड सक्रिय · सर्वर AI के लिए GEMINI_API_KEY जोड़ें।'
              : 'Browser Voice Mode active · Add GEMINI_API_KEY on host for Gemini AI.'
          );
        }
        speakBrowserVoice(replyText, modeRef.current);
        return;
      }

      setIsAskingText(true);
      setStatusMessage(
        language === 'hi'
          ? 'स्ट्रैटेजिस्ट आपका प्लान तैयार कर रहा है...'
          : 'Preparing your custom strategy response...'
      );
      startWaveLoop();
      levelRef.current = 0.55;

      try {
        const res = await fetch('./api/voice-advisor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: query,
            mode: modeRef.current,
            wantAudio: true,
            history: transcript.map((item) => ({
              role: item.role === 'user' ? 'user' : 'model',
              text: item.text,
            })),
          }),
        });

        const contentType = res.headers.get('content-type') ?? '';
        if (res.status === 503 || !contentType.includes('application/json')) {
          setBackendCaps({
            checked: true,
            hasBackend: res.status === 503 ? backendCaps.hasBackend : false,
            liveWs: false,
            geminiConfigured: false,
          });
          const replyText = getStaticHostReply(query, modeRef.current);
          appendTranscript('advisor', replyText);
          speakBrowserVoice(replyText, modeRef.current);
          return;
        }

        const data = (await res.json()) as {
          reply?: string;
          audioBase64?: string;
          audioMimeType?: string;
          error?: string;
        };

        if (!res.ok || data.error) {
          setErrorMessage(
            data.error ??
              'Unable to reach the Growth Strategist right now. Please try again.'
          );
          stopWaveLoop();
          setStatusMessage(null);
          return;
        }

        if (data.reply) {
          appendTranscript('advisor', data.reply);
        }

        if (data.audioBase64) {
          if (audioElRef.current) {
            audioElRef.current.pause();
          }
          const audio = new Audio(
            `data:${data.audioMimeType ?? 'audio/wav'};base64,${data.audioBase64}`
          );
          audioElRef.current = audio;
          setIsSpeaking(true);
          levelRef.current = 0.72;
          audio.onended = () => {
            setIsSpeaking(false);
            stopWaveLoop();
            setStatusMessage(null);
          };
          audio.onerror = () => {
            setIsSpeaking(false);
            stopWaveLoop();
            setStatusMessage(null);
          };
          await audio.play().catch(() => {
            setIsSpeaking(false);
            stopWaveLoop();
            setStatusMessage(null);
          });
        } else {
          stopWaveLoop();
          setStatusMessage(null);
        }
      } catch {
        setErrorMessage(
          language === 'hi'
            ? 'नेटवर्क त्रुटि: कृपया पुनः प्रयास करें।'
            : 'Network error while reaching the voice strategist. Please retry.'
        );
        stopWaveLoop();
        setStatusMessage(null);
      } finally {
        setIsAskingText(false);
      }
    },
    [
      appendTranscript,
      backendCaps.checked,
      backendCaps.geminiConfigured,
      backendCaps.hasBackend,
      isAskingText,
      language,
      speakBrowserVoice,
      startWaveLoop,
      stopWaveLoop,
      textQuestion,
      transcript,
    ]
  );

  const startSpeechRecognitionFallback = useCallback(() => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setIsConnecting(false);
      setStatusMessage(
        language === 'hi'
          ? 'नीचे अपना प्रश्न लिखें या किसी विषय पर टैप करें — तुरंत ऑडियो जवाब सुनें।'
          : 'Type your question or tap a topic below to hear an instant voice strategy reply.'
      );
      textInputRef.current?.focus();
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = modeRef.current === 'English' ? 'en-IN' : 'hi-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognitionRef.current = recognition;
    isLiveRef.current = true;
    setIsConnecting(false);
    setIsLiveActive(true);
    startWaveLoop();
    levelRef.current = 0.5;
    setStatusMessage(
      language === 'hi'
        ? 'माइक चालू है — अपना प्रश्न बोलें...'
        : 'Listening via browser mic — speak your question...'
    );

    recognition.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript?.trim();
      cleanupLiveSession();
      if (spoken) {
        void handleAskText(spoken);
      }
    };
    recognition.onerror = () => {
      cleanupLiveSession();
      setErrorMessage(
        language === 'hi'
          ? 'माइक से आवाज़ नहीं मिली। नीचे टाइप करें या टॉपिक चुनें।'
          : 'Could not capture mic audio. Type your question or pick a topic below.'
      );
      textInputRef.current?.focus();
    };
    recognition.onend = () => {
      if (isLiveRef.current) {
        cleanupLiveSession();
      }
    };

    try {
      recognition.start();
    } catch {
      cleanupLiveSession();
      textInputRef.current?.focus();
    }
  }, [cleanupLiveSession, handleAskText, language, startWaveLoop]);

  const startLiveConversation = useCallback(async () => {
    if (isLiveRef.current || isConnecting) {
      cleanupLiveSession();
      return;
    }

    setErrorMessage(null);
    setStatusMessage(
      language === 'hi'
        ? 'वॉइस एडवाइज़र से कनेक्ट हो रहा है...'
        : 'Connecting to live voice strategist...'
    );
    setIsConnecting(true);

    if (
      backendCaps.checked &&
      (!backendCaps.hasBackend || !backendCaps.liveWs || !backendCaps.geminiConfigured)
    ) {
      startSpeechRecognitionFallback();
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setIsConnecting(false);
      setStatusMessage(null);
      setErrorMessage(
        language === 'hi'
          ? 'इस ब्राउज़र में माइक्रोफ़ोन उपलब्ध नहीं है — नीचे सवाल लिखकर वॉइस उत्तर सुनें।'
          : 'Microphone capture is unavailable here — type your question below to hear an instant audio response.'
      );
      textInputRef.current?.focus();
      return;
    }

    let micStream: MediaStream;
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = micStream;
    } catch {
      setIsConnecting(false);
      setStatusMessage(null);
      setErrorMessage(
        language === 'hi'
          ? 'माइक्रोफ़ोन अनुमति नहीं मिली। नीचे अपना सवाल टाइप करें या किसी टॉपिक पर टैप करें।'
          : 'Microphone access was declined. Type your question or pick a topic below to hear an instant voice reply.'
      );
      textInputRef.current?.focus();
      return;
    }

    const inputCtx = createSafeAudioContext(16000);
    const outputCtx = createSafeAudioContext(24000);
    await inputCtx.resume().catch(() => {});
    await outputCtx.resume().catch(() => {});
    inputCtxRef.current = inputCtx;
    outputCtxRef.current = outputCtx;

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws/voice-advisor?mode=${encodeURIComponent(
      modeRef.current
    )}`;
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      if (wsRef.current !== ws) return;
      isLiveRef.current = true;
      setIsConnecting(false);
      setIsLiveActive(true);
      setStatusMessage(
        language === 'hi'
          ? 'माइक्रोफ़ोन सक्रिय है — हिंदी, अंग्रेज़ी या हिंग्लिश में पूछें।'
          : 'Listening live — ask about Meta Ads budget, Google Maps SEO, or plans.'
      );
      startWaveLoop();

      const source = inputCtx.createMediaStreamSource(micStream);
      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;

      source.connect(processor);
      processor.connect(inputCtx.destination);

      processor.onaudioprocess = (event) => {
        if (!isLiveRef.current || ws.readyState !== WebSocket.OPEN) return;
        const channelData = event.inputBuffer.getChannelData(0);
        let sumSq = 0;
        for (let i = 0; i < channelData.length; i += 1) {
          sumSq += channelData[i] * channelData[i];
        }
        const rms = Math.sqrt(sumSq / channelData.length);
        if (rms > 0.015) {
          levelRef.current = Math.max(levelRef.current, Math.min(1, rms * 6));
        }
        const pcmBase64 = float32ToPcm16Base64(channelData, inputCtx.sampleRate);
        ws.send(JSON.stringify({ audio: pcmBase64 }));
      };
    };

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data as string) as {
          ready?: boolean;
          audio?: string;
          inputTranscript?: string;
          outputTranscript?: string;
          interrupted?: boolean;
          error?: string;
          closed?: boolean;
        };

        if (msg.error) {
          setErrorMessage(msg.error);
          cleanupLiveSession();
          return;
        }
        if (msg.interrupted) {
          stopScheduledAudio();
        }
        if (msg.inputTranscript) {
          appendTranscript('user', msg.inputTranscript);
        }
        if (msg.outputTranscript) {
          appendTranscript('advisor', msg.outputTranscript);
        }
        if (msg.audio) {
          playPcm24kChunk(msg.audio);
        }
        if (msg.closed) {
          cleanupLiveSession();
        }
      } catch {
        // Ignore malformed frame
      }
    };

    ws.onerror = () => {
      cleanupLiveSession();
      startSpeechRecognitionFallback();
    };

    ws.onclose = () => {
      if (isLiveRef.current || isConnecting) {
        cleanupLiveSession();
      }
    };
  }, [
    appendTranscript,
    backendCaps.checked,
    backendCaps.geminiConfigured,
    backendCaps.hasBackend,
    backendCaps.liveWs,
    cleanupLiveSession,
    isConnecting,
    language,
    playPcm24kChunk,
    startSpeechRecognitionFallback,
    startWaveLoop,
    stopScheduledAudio,
  ]);

  useEffect(() => {
    if (activationSignal > prevSignalRef.current) {
      prevSignalRef.current = activationSignal;
      void startLiveConversation();
    }
  }, [activationSignal, startLiveConversation]);

  return (
    <div
      id="voice-advisor"
      className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_14px_38px_rgba(15,23,42,0.08)] sm:p-6 dark:border-indigo-500/25 dark:bg-[#10162B] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
    >
      <div>
        {/* Card Header: Strategist Label + Clean Unboxed Language Selector */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3 dark:border-indigo-500/20">
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-800 dark:text-neutral-200">
            <Volume2
              className="h-3.5 w-3.5 text-[#4F46E5] dark:text-[#818CF8]"
              aria-hidden="true"
            />
            <span>
              {language === 'hi'
                ? 'रियल-टाइम वॉइस ग्रोथ स्ट्रैटेजिस्ट'
                : 'Real-Time Voice Growth Strategist'}
            </span>
          </div>

          <div
            role="group"
            aria-label="Voice advisor language mode"
            className="flex items-center gap-1.5 text-xs"
          >
            {(['Hindi', 'English', 'Hinglish'] as AdvisorMode[]).map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-neutral-400 dark:text-neutral-500">
                    ·
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setMode(item)}
                  aria-pressed={mode === item}
                  className={`min-h-[28px] px-0.5 font-medium transition-colors whitespace-nowrap shrink-0 ${
                    mode === item
                      ? 'font-semibold text-[#1D4ED8] underline underline-offset-4 dark:text-[#60A5FA]'
                      : 'text-neutral-500 hover:text-neutral-900 dark:text-indigo-200/75 dark:hover:text-white'
                  }`}
                >
                  {item}
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Title & Hindi Explanation */}
        <h2 className="mt-4 font-display text-lg font-bold leading-snug tracking-tight text-neutral-950 sm:text-xl dark:text-white">
          {language === 'hi'
            ? 'अपने एड बजट, SEO या फ़नल रणनीति के बारे में लाइव पूछें'
            : 'Ask About Your Ad Budget, SEO, or Funnel Strategy Live'}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-indigo-100/80">
          अपने बिज़नेस के लिए सही मार्केटिंग प्लान, Meta/Google Ads ROI या SEO रोडमैप के बारे
          में हमारे रियल-टाइम वॉइस एडवाइज़र से सीधे बात करें।
        </p>

        {/* Interactive Audio Waveform Panel */}
        <div
          aria-label="Live audio activity waveform"
          className="mt-5 flex h-20 items-center justify-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-100 px-4 sm:gap-2 dark:border-indigo-500/20 dark:bg-[#0A0F24]"
        >
          {bars.map((scale, index) => (
            <span
              key={index}
              className={`block h-12 w-1.5 origin-center rounded-full transition-transform duration-100 ${
                isLiveActive || isSpeaking || isAskingText
                  ? 'bg-[#4F46E5] dark:bg-[#818CF8]'
                  : 'bg-[#4F46E5]/70 dark:bg-[#6366F1]'
              }`}
              style={{ transform: `scaleY(${scale.toFixed(2)})` }}
            />
          ))}
        </div>

        {/* Live Status / Error / Transcript Feedback */}
        {(statusMessage || errorMessage || transcript.length > 0) && (
          <div className="mt-3 space-y-2 rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-xs dark:border-neutral-800 dark:bg-[#0A0F1D]">
            {statusMessage && !errorMessage && (
              <p className="font-medium text-[#1D4ED8] dark:text-[#93C5FD]">
                {statusMessage}
              </p>
            )}

            {errorMessage && (
              <div className="space-y-1.5 text-amber-800 dark:text-amber-300">
                <p>{errorMessage}</p>
                <div className="flex flex-wrap items-center gap-3 pt-0.5">
                  <button
                    type="button"
                    onClick={onBookAudit}
                    className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] underline underline-offset-2 dark:text-[#60A5FA]"
                  >
                    <span>
                      {language === 'hi' ? 'फ्री ऑडिट फ़ॉर्म खोलें' : 'Open Free Audit Form'}
                    </span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      'Namaste Shivay Growth Studio! I want to discuss my ad budget & marketing strategy.',
                      WHATSAPP_NUMBER
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
                  >
                    WhatsApp +91 92596 38078
                  </a>
                </div>
              </div>
            )}

            {transcript.length > 0 && (
              <div className="max-h-32 space-y-1.5 overflow-y-auto pr-1">
                {transcript.map((item) => (
                  <p
                    key={item.id}
                    className="leading-relaxed text-neutral-700 dark:text-neutral-200"
                  >
                    <span className="font-semibold text-neutral-950 dark:text-white">
                      {item.role === 'user'
                        ? language === 'hi'
                          ? 'आप: '
                          : 'You: '
                        : language === 'hi'
                          ? 'स्ट्रैटेजिस्ट: '
                          : 'Strategist: '}
                    </span>
                    {item.text}
                  </p>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Action Area: Start Voice Button + Quick Question Input + Plan Footer */}
      <div className="mt-5">
        <button
          type="button"
          onClick={startLiveConversation}
          className={`btn-3d-indigo inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
            isLiveActive
              ? 'bg-rose-600 hover:bg-rose-700 dark:bg-rose-600 dark:hover:bg-rose-500'
              : 'bg-[#5B4DFB] hover:bg-[#4F46E5] dark:bg-[#5B4DFB] dark:hover:bg-[#6D60FF]'
          }`}
        >
          {isConnecting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>
                {language === 'hi' ? 'कनेक्ट हो रहा है...' : 'Connecting Live Voice...'}
              </span>
            </>
          ) : isLiveActive ? (
            <>
              <MicOff className="h-4 w-4" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'लाइव वॉइस कॉल समाप्त करें'
                  : 'End Live Voice Conversation'}
              </span>
            </>
          ) : (
            <>
              <Mic className="h-4 w-4" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'रियल-टाइम वॉइस बातचीत शुरू करें'
                  : 'Start Real-Time Voice Conversation'}
              </span>
            </>
          )}
        </button>

        {/* Quick Topic Prompts + Text Input Fallback */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {QUICK_TOPICS.map((topic) => (
            <button
              key={topic.labelEn}
              type="button"
              disabled={isAskingText}
              onClick={() =>
                handleAskText(language === 'hi' ? topic.promptHi : topic.promptEn)
              }
              className="min-h-[34px] rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-100 whitespace-nowrap shrink-0 disabled:opacity-50 dark:border-indigo-500/20 dark:bg-[#0D1326] dark:text-indigo-100 dark:hover:bg-indigo-950/60"
            >
              {language === 'hi' ? topic.labelHi : topic.labelEn}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleAskText();
          }}
          className="mt-2.5 flex items-center gap-2"
        >
          <input
            ref={textInputRef}
            type="text"
            value={textQuestion}
            onChange={(e) => setTextQuestion(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'या यहाँ टाइप करके पूछें (जैसे: Meta Ads ROI)...'
                : 'Or type a question (e.g., Best ₹15k Meta Ads plan)...'
            }
            className="min-h-[42px] flex-1 rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-xs text-neutral-950 placeholder:text-neutral-400 focus:border-[#4F46E5] focus:outline-none dark:border-indigo-500/25 dark:bg-[#0A0F24] dark:text-white dark:placeholder:text-indigo-200/45"
          />
          <button
            type="submit"
            disabled={isAskingText || !textQuestion.trim()}
            aria-label={language === 'hi' ? 'प्रश्न भेजें' : 'Send question'}
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-neutral-300 bg-neutral-100 px-3 text-neutral-800 transition-colors hover:bg-neutral-200 disabled:opacity-45 dark:border-indigo-500/30 dark:bg-indigo-950/60 dark:text-indigo-100 dark:hover:bg-indigo-900"
          >
            {isAskingText ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </form>

        <p className="mt-3 text-center text-xs text-neutral-500 dark:text-indigo-200/65">
          {language === 'hi'
            ? 'तुरंत ऑडियो जवाब · कस्टम ग्रोथ प्लान तुलना'
            : 'Instant audio response · Compare Custom Quote plans'}
        </p>
      </div>
    </div>
  );
}
