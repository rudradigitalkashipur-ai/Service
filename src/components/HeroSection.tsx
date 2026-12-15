import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Globe,
  Languages,
  MapPin,
  MessageSquare,
  Mic,
  Moon,
  Sun,
  Zap,
} from 'lucide-react';
import { Language, STUDIO_IMAGES, ThemeMode } from '../data/studioData';
import { Tilt3D } from './Tilt3D';
import { VoiceAdvisorCard } from './VoiceAdvisorCard';

type HeroTab = 'website' | 'whatsapp' | 'maps';

interface HeroSectionProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  onPrimaryAction: () => void;
  onOpenWhatsappDemo: () => void;
  onOpenPitchGuide: () => void;
}

const STUDIO_METRICS = [
  { value: '19', labelEn: 'Indian Business Demos', labelHi: 'भारतीय बिज़नेस डेमो' },
  { value: '0%', labelEn: 'Order Commission Fee', labelHi: 'ऐप कमीशन शुल्क' },
  { value: 'HI + EN', labelEn: 'Bilingual Content Delivery', labelHi: 'हिंदी व अंग्रेज़ी कंटेंट' },
  { value: '24/7', labelEn: 'Automated WhatsApp Desk', labelHi: 'ऑटोमेटेड WhatsApp डेस्क' },
];

export function HeroSection({
  language,
  onChangeLanguage,
  theme,
  onChangeTheme,
  onPrimaryAction,
  onOpenWhatsappDemo,
  onOpenPitchGuide,
}: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<HeroTab>('website');
  const [heroImgError, setHeroImgError] = useState(false);
  const [voiceActivationSignal, setVoiceActivationSignal] = useState(0);

  const previewCopy: Record<
    HeroTab,
    { titleEn: string; titleHi: string; bodyEn: string; bodyHi: string; metaEn: string; metaHi: string }
  > = {
    website: {
      titleEn: '3D Mobile-Ready Storefronts & Booking Sites',
      titleHi: '3D मोबाइल-फ़्रेंडली वेबसाइट व बुकिंग पोर्टल',
      bodyEn:
        'Fast mobile sites for Indian restaurants, saree showrooms, coaching batches & clinics—sending structured carts straight to WhatsApp.',
      bodyHi:
        'भारतीय रेस्टोरेंट, साड़ी शोरूम, कोचिंग और क्लिनिक के लिए तेज़ मोबाइल वेब ऐप जो सीधे आपके WhatsApp पर ऑर्डर भेजते हैं।',
      metaEn: 'Mobile Web App · Fast 4G Load · HI & EN',
      metaHi: 'मोबाइल वेब ऐप · तेज़ 4G स्पीड · हिंदी व अंग्रेज़ी',
    },
    whatsapp: {
      titleEn: 'Automated WhatsApp Replies & UPI Reminders',
      titleHi: 'ऑटोमेटेड WhatsApp रिप्लाई व UPI रिमाइंडर',
      bodyEn:
        'Answer pricing queries 24×7, dispatch digital catalogues automatically, and send scheduled tiffin or coaching fee UPI reminders.',
      bodyHi:
        'ग्राहकों के सवालों का 24×7 तुरंत जवाब, डिजिटल कैटलॉग शेयरिंग और मंथली फीस/टिफ़िन UPI रिमाइंडर ऑटोमेशन।',
      metaEn: '24×7 Auto-Reply · Catalogue Bot · Order Queue',
      metaHi: '24×7 ऑटो-रिप्लाई · कैटलॉग बॉट · ऑर्डर ट्रैकिंग',
    },
    maps: {
      titleEn: 'Google Maps Ranking & Local Meta Ads',
      titleHi: 'Google Maps रैंकिंग और लोकल Meta विज्ञापन',
      bodyEn:
        'Rank first when customers in Kashipur, Rudrapur, Haldwani, and Ramnagar search nearby, backed by Hindi/English reels.',
      bodyHi:
        'काशीपुर, रुद्रपुर, हल्द्वानी और रामनगर के ग्राहक जब Google पर खोजें, तो आपका बिज़नेस सबसे ऊपर दिखे।',
      metaEn: 'Google Business Profile · Radius Targeting · Call Tracking',
      metaHi: 'Google प्रोफाइल · लोकल एरिया टारगेटिंग · कॉल रिपोर्ट',
    },
  };

  const currentPreview = previewCopy[activeTab];

  function handleTalkToAdvisor() {
    const el = document.getElementById('voice-advisor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setVoiceActivationSignal((count) => count + 1);
  }

  return (
    <section
      id="home"
      className="border-b border-neutral-200 pt-6 pb-12 sm:pt-10 sm:pb-16 dark:border-neutral-800 dark:bg-gradient-to-b dark:from-[#0C1230] dark:via-[#080C1C] dark:to-[#070A12]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero Toolbar: Regional marker + Language/Theme switches */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4 dark:border-indigo-500/20">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-600 dark:text-neutral-300">
            <span>
              {language === 'hi' ? 'काशीपुर, उत्तराखंड' : 'Kashipur, Uttarakhand'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {language === 'hi' ? 'डिजिटल मार्केटिंग एजेंसी' : 'Digital Marketing Agency'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {language === 'hi' ? 'वेब व WhatsApp सिस्टम' : 'Web & WhatsApp Systems'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <Languages
                className="ml-1.5 h-3.5 w-3.5 text-neutral-500 dark:text-neutral-400"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                aria-pressed={language === 'en'}
                className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  language === 'en'
                    ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                    : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('hi')}
                aria-pressed={language === 'hi'}
                className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  language === 'hi'
                    ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                    : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                हिंदी
              </button>
            </div>

            {/* Theme Switcher */}
            <div
              role="group"
              aria-label="Theme switcher"
              className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <button
                type="button"
                onClick={() => onChangeTheme('light')}
                aria-pressed={theme === 'light'}
                aria-label="Light mode"
                className={`inline-flex min-h-[32px] items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  theme === 'light'
                    ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                    : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{language === 'hi' ? 'लाइट' : 'Light'}</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('dark')}
                aria-pressed={theme === 'dark'}
                aria-label="Dark mode"
                className={`inline-flex min-h-[32px] items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  theme === 'dark'
                    ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                    : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{language === 'hi' ? 'डार्क' : 'Dark'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Split Hero Grid: Proposition + Live Voice Growth Strategist */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Agency Headline, Hindi Subheadline, Primary CTAs & Preview */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#B45309] dark:text-[#FACC15]">
                {language === 'hi'
                  ? 'भारत की परफ़ॉर्मेंस-फ़र्स्ट डिजिटल मार्केटिंग एजेंसी · फुल-स्टैक ग्रोथ पार्टनर'
                  : "India's Performance-First Digital Marketing Agency · Full-Stack Growth Partner"}
              </p>

              <h1
                className="mt-3 max-w-2xl text-balance font-display font-bold tracking-tight text-neutral-950 dark:text-white"
                style={{ fontSize: 'clamp(2.15rem, 3.9vw, 3.45rem)', lineHeight: 1.08 }}
              >
                {language === 'hi' ? (
                  <>
                    हर क्लिक को असली ग्राहक में बदलें —{' '}
                    <span className="text-[#B45309] dark:text-[#FACC15]">
                      Shivay Growth Studio
                    </span>
                  </>
                ) : (
                  <>
                    Turn Clicks Into Customers with{' '}
                    <span className="text-[#B45309] dark:text-[#FACC15]">
                      Shivay Growth Studio
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                हम सिर्फ लाइक्स और व्यूज़ नहीं बढ़ाते—हम डेटा-आधारित एडवरटाइजिंग, SEO और
                हाई-कन्वर्टिंग फ़नल्स के ज़रिए आपके बिज़नेस की असली सेल्स और रेवेन्यू बढ़ाते
                हैं।
              </p>

              {/* Hero Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href="#demos"
                  className="btn-3d-blue inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0 sm:w-auto shadow-md"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {language === 'hi' ? '🚀 लाइव डेमो देखें (27+ Demos)' : '🚀 Explore Live Demos (27+)'}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="btn-3d-amber inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-[#EAB308] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] whitespace-nowrap shrink-0 sm:w-auto"
                >
                  <Zap className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {language === 'hi' ? 'मुफ़्त ग्रोथ ऑडिट पाएं' : 'Get Free Growth Audit'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleTalkToAdvisor}
                  className="btn-3d-neutral inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] whitespace-nowrap shrink-0 sm:w-auto dark:border-indigo-400/35 dark:bg-[#0E1530] dark:text-white dark:hover:bg-indigo-950/60"
                >
                  <Mic
                    className="h-4 w-4 text-[#4F46E5] dark:text-[#818CF8]"
                    aria-hidden="true"
                  />
                  <span>
                    {language === 'hi'
                      ? 'लाइव वॉइस एडवाइज़र'
                      : 'Voice Advisor'}
                  </span>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-5">
                <a
                  href="#services"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-neutral-900 transition-colors hover:text-[#1D4ED8] hover:underline underline-offset-4 dark:text-white dark:hover:text-[#FACC15]"
                >
                  <span>{language === 'hi' ? '9 डिजिटल सेवाएं देखें' : 'Explore 9 Services'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenPitchGuide}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:underline underline-offset-4 dark:text-[#60A5FA]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{language === 'hi' ? 'ग्रोथ प्लेबुक पढ़ें' : 'Growth Playbook'}</span>
                </button>
              </div>
            </div>

            {/* Interactive System Switcher & Kashipur Studio Preview */}
            <Tilt3D maxTilt={2.5} className="mt-7">
              <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-[0_10px_28px_rgba(15,23,42,0.05)] sm:p-5 dark:border-neutral-800 dark:bg-[#111726] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
                <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-neutral-100 p-1 dark:bg-neutral-900">
                  <button
                    type="button"
                    onClick={() => setActiveTab('website')}
                    className={`inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === 'website'
                        ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                        : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                    }`}
                  >
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{language === 'hi' ? 'वेब ऐप प्रीव्यू' : 'Web App'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('whatsapp')}
                    className={`inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === 'whatsapp'
                        ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                        : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                    }`}
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{language === 'hi' ? 'WhatsApp बॉट' : 'WhatsApp Bot'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('maps')}
                    className={`inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === 'maps'
                        ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                        : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{language === 'hi' ? 'Maps व Ads' : 'Maps & Ads'}</span>
                  </button>
                </div>

                <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-900 sm:h-24 sm:w-32 dark:border-neutral-800">
                    {!heroImgError ? (
                      <img
                        src={STUDIO_IMAGES.heroStudio}
                        alt={
                          language === 'hi'
                            ? 'काशीपुर डिजिटल मार्केटिंग रणनीति डेस्क'
                            : 'Shivay Growth Studio Kashipur strategy desk'
                        }
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgError(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="h-full w-full bg-gradient-to-br from-neutral-900 via-[#1E3A8A] to-neutral-950"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
                      {language === 'hi' ? currentPreview.titleHi : currentPreview.titleEn}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {language === 'hi' ? currentPreview.bodyHi : currentPreview.bodyEn}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-neutral-500 dark:text-neutral-400">
                        {language === 'hi' ? currentPreview.metaHi : currentPreview.metaEn}
                      </span>
                      {activeTab === 'whatsapp' && (
                        <button
                          type="button"
                          onClick={onOpenWhatsappDemo}
                          className="inline-flex min-h-[32px] items-center justify-center rounded-lg border border-neutral-300 bg-neutral-50 px-2.5 py-1 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 whitespace-nowrap shrink-0 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700"
                        >
                          {language === 'hi' ? 'बॉट टेस्ट करें' : 'Test Bot Flow'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3D>
          </div>

          {/* Right Column: Real-Time Voice Growth Strategist */}
          <div className="lg:col-span-6">
            <Tilt3D maxTilt={2} className="h-full">
              <VoiceAdvisorCard
                language={language}
                activationSignal={voiceActivationSignal}
                onBookAudit={onPrimaryAction}
              />
            </Tilt3D>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Metrics Strip */}
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 md:grid-cols-4 dark:border-neutral-800 dark:bg-neutral-800">
          {STUDIO_METRICS.map((item) => (
            <div key={item.labelEn} className="bg-white px-5 py-4 dark:bg-[#111726]">
              <div className="font-tabular text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                {item.value}
              </div>
              <div className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                {language === 'hi' ? item.labelHi : item.labelEn}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
