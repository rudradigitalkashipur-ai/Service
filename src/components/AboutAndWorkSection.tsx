import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  Check,
  Dumbbell,
  GraduationCap,
  MapPin,
  ShoppingBag,
  Sparkles,
  Utensils,
} from 'lucide-react';
import {
  ABOUT_COMMITMENTS,
  Language,
  SERVICE_CITIES,
  STUDIO_IMAGES,
  WORK_SHOWCASE,
} from '../data/studioData';
import { Tilt3D } from './Tilt3D';

interface AboutAndWorkSectionProps {
  language: Language;
  onOpenPitchGuide: () => void;
  onOpenDemoById: (demoId: number) => void;
  onRequestConsultation: () => void;
}

function getWorkIcon(id: string) {
  switch (id) {
    case 'restaurant':
      return Utensils;
    case 'fitness':
      return Dumbbell;
    case 'retail':
      return ShoppingBag;
    case 'realestate':
      return Building2;
    case 'fashion':
      return Sparkles;
    case 'education':
    default:
      return GraduationCap;
  }
}

export function AboutAndWorkSection({
  language,
  onOpenPitchGuide,
  onOpenDemoById,
  onRequestConsultation,
}: AboutAndWorkSectionProps) {
  const [aboutImgError, setAboutImgError] = useState(false);
  const [failedWorkIds, setFailedWorkIds] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* About Shivay Growth Studio + Kashipur Growth Blueprint */}
      <section
        id="about"
        className="scroll-mt-20 border-t border-neutral-200 bg-[#F2F4F8] py-14 sm:py-20 dark:border-neutral-800 dark:bg-[#0B101B]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* 3D Team Studio Visual Card */}
            <div className="lg:col-span-5">
              <Tilt3D maxTilt={3.5} className="h-full">
                <div className="relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-900 shadow-[0_18px_45px_rgba(15,23,42,0.12)] dark:border-neutral-800 dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
                  {!aboutImgError ? (
                    <img
                      src={STUDIO_IMAGES.heroStudio}
                      alt={
                        language === 'hi'
                          ? 'काशीपुर में शिवाय ग्रोथ स्टूडियो डिजिटल मार्केटिंग टीम'
                          : 'Shivay Growth Studio marketing and design team in Kashipur'
                      }
                      referrerPolicy="no-referrer"
                      onError={() => setAboutImgError(true)}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0B101B]"
                    />
                  )}

                  {/* Measured Contrast Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/15"
                  />

                  <div className="relative z-10 p-6 text-white sm:p-7">
                    <p className="text-xs font-semibold text-[#FACC15]">
                      {language === 'hi' ? 'काशीपुर ग्रोथ ब्लूप्रिंट' : 'Kashipur Growth Blueprint'}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                      {language === 'hi'
                        ? 'ऑफ़लाइन भरोसा + डिजिटल विज़िबिलिटी'
                        : 'Offline Trust Meets Digital Visibility'}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-300">
                      Shivay Growth Studio · {language === 'hi' ? 'रणनीति व क्रियान्वयन' : 'Strategy & Execution'}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2 text-xs">
                      <div className="flex items-center justify-between rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 backdrop-blur-sm">
                        <span className="font-semibold text-white">
                          01. Google Search &amp; Maps
                        </span>
                        <span className="text-[#FACC15]">
                          {language === 'hi' ? 'लोकल खोज' : 'Local Discovery'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 backdrop-blur-sm">
                        <span className="font-semibold text-white">
                          02. Instagram Reels &amp; Meta Ads
                        </span>
                        <span className="text-[#93C5FD]">
                          {language === 'hi' ? 'सटीक रीच' : 'Targeted Reach'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-emerald-400/35 bg-emerald-950/75 px-3.5 py-2.5 backdrop-blur-sm">
                        <span className="font-semibold text-white">
                          03. Website + WhatsApp Desk
                        </span>
                        <span className="text-emerald-300">
                          {language === 'hi' ? 'सीधे ग्राहक ऑर्डर' : 'Direct Enquiries'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt3D>
            </div>

            {/* Agency Philosophy & Commitments */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                {language === 'hi' ? 'हमारे बारे में' : 'About Shivay Growth Studio'}
              </p>

              <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
                {language === 'hi'
                  ? 'छोटे और स्थानीय बिज़नेस के लिए, बड़ी डिजिटल सोच'
                  : 'Practical Digital Growth Built for Indian Businesses'}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base dark:text-neutral-300">
                {language === 'hi'
                  ? 'हम मानते हैं कि हर स्थानीय बिज़नेस — चाहे वह रेस्टोरेंट हो, साड़ी शोरूम हो, डेंटल क्लिनिक हो, किराना स्टोर हो या कोचिंग सेंटर — सही रणनीति और नियमित काम से डिजिटल दुनिया में अपनी मजबूत पहचान बना सकता है।'
                  : 'Every local Indian business — whether a heritage restaurant, saree emporium, clinic, boutique, or coaching centre — deserves a unified digital system that delivers real phone calls and WhatsApp bookings without unnecessary complexity.'}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base dark:text-neutral-300">
                {language === 'hi'
                  ? 'Shivay Growth Studio आपके बिज़नेस को सिर्फ़ ऑनलाइन नहीं लाता — हमारा लक्ष्य है असली ग्राहक, सीधी WhatsApp पूछताछ और हर महीने मापने योग्य बिक्री।'
                  : 'Shivay Growth Studio goes beyond likes and views — our focus is direct customers, 0% commission ordering portals, and measurable monthly revenue growth.'}
              </p>

              {/* Founder & Lead Strategist Card */}
              <div className="mt-5 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-[#111726]">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1D4ED8] text-white font-bold text-base shadow-md">
                    AV
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-neutral-950 dark:text-white">
                      Anuj Vishnoi
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {language === 'hi' ? 'संस्थापक एवं मुख्य विकास रणनीतिकार' : 'Founder & Lead Growth Strategist'} · Kashipur Desk
                    </p>
                  </div>
                </div>
              </div>

              <ul className="mt-6 divide-y divide-neutral-200 border-t border-b border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
                {ABOUT_COMMITMENTS.map((item) => (
                  <li
                    key={item.en}
                    className="flex items-center gap-3 py-3 text-sm text-neutral-800 dark:text-neutral-200"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span>{language === 'hi' ? item.hi : item.en}</span>
                  </li>
                ))}
              </ul>

              {/* Service Cities Strip (Clean Typographic List — Zero Pills) */}
              <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                <span className="font-semibold text-neutral-900 dark:text-white">
                  {language === 'hi' ? 'सेवा क्षेत्र:' : 'Active Regions:'}
                </span>
                {SERVICE_CITIES.map((city, idx) => (
                  <span key={city.en} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{language === 'hi' ? city.hi : city.en}</span>
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenPitchGuide}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-50 whitespace-nowrap shrink-0 dark:border-neutral-700 dark:bg-[#111726] dark:text-white dark:hover:bg-neutral-800"
                >
                  <BookOpen className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>
                    {language === 'hi' ? 'इंडस्ट्री ग्रोथ प्लेबुक पढ़ें' : 'Read Growth Playbook'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onRequestConsultation}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
                >
                  <span>
                    {language === 'hi' ? 'स्टूडियो से बात करें' : 'Schedule Free Discovery Call'}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Sector Campaign & Work Highlights */}
      <section
        id="work"
        className="scroll-mt-20 border-t border-neutral-200 bg-white py-14 sm:py-20 dark:border-neutral-800 dark:bg-[#070A12]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              {language === 'hi' ? 'इंडस्ट्री-अनुसार कार्य क्षेत्र' : 'Campaign & Sector Highlights'}
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              {language === 'hi'
                ? '6 प्रमुख भारतीय व्यापार क्षेत्रों के लिए डिजिटल कार्य'
                : 'Proven digital workflows across six local Indian sectors'}
            </h2>
            <p className="mt-3 text-base text-neutral-600 dark:text-neutral-300">
              {language === 'hi'
                ? 'हॉस्पिटैलिटी, फ़िटनेस, किराना रिटेल, रियल एस्टेट, फ़ैशन और शिक्षा संस्थानों के लिए तैयार सिस्टम।'
                : 'Structured funnels spanning hospitality, fitness gyms, retail kirana, property listings, bridal fashion, and coaching institutes.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WORK_SHOWCASE.map((work) => {
              const Icon = getWorkIcon(work.id);
              const showPhoto = Boolean(work.imageSrc) && !failedWorkIds[work.id];

              return (
                <Tilt3D key={work.id} maxTilt={3.5} className="h-full">
                  <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-colors duration-150 hover:border-neutral-300 dark:border-neutral-800 dark:bg-[#111726] dark:shadow-[0_12px_30px_rgba(0,0,0,0.35)] dark:hover:border-neutral-700">
                    <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden border-b border-neutral-200 dark:border-neutral-800">
                      {showPhoto && work.imageSrc ? (
                        <img
                          src={work.imageSrc}
                          alt={`${language === 'hi' ? work.titleHi : work.title}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedWorkIds((prev) => ({ ...prev, [work.id]: true }))
                          }
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <>
                          <div
                            aria-hidden="true"
                            className="absolute inset-0"
                            style={{ background: work.accentGradient }}
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-20"
                            style={{
                              backgroundImage:
                                'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
                              backgroundSize: '28px 28px',
                            }}
                          />
                        </>
                      )}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15"
                      />

                      <div className="relative z-10 flex items-center justify-between p-4">
                        <span className="text-xs font-semibold text-[#FACC15]">
                          {language === 'hi' ? work.sectorHi : work.sector}
                        </span>
                        <div className="grid h-9 w-9 place-items-center rounded-lg border border-white/25 bg-black/45 text-white backdrop-blur-sm">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>

                      <div className="relative z-10 p-4 text-white">
                        <h3 className="font-display text-lg font-bold text-white">
                          {language === 'hi' ? work.titleHi : work.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex-1 p-5">
                      <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                        {language === 'hi' ? work.descHi : work.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-neutral-100 px-5 py-3 text-xs dark:border-neutral-800/80">
                      <span className="font-medium text-neutral-600 dark:text-neutral-400">
                        {language === 'hi' ? work.metricHi : work.metric}
                      </span>
                      {work.demoId ? (
                        <button
                          type="button"
                          onClick={() => onOpenDemoById(work.demoId!)}
                          className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 dark:text-[#60A5FA]"
                        >
                          <span>{language === 'hi' ? 'डेमो देखें' : 'View Demo'}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={onRequestConsultation}
                          className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 dark:text-[#60A5FA]"
                        >
                          <span>{language === 'hi' ? 'पूछताछ करें' : 'Enquire'}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </article>
                </Tilt3D>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
