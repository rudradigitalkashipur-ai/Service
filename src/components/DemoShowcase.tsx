import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Search } from 'lucide-react';
import {
  BUSINESS_DEMOS,
  BusinessDemo,
  CATEGORY_FILTERS,
  DemoCategory,
  Language,
  VERCEL_ECOSYSTEM_LINKS,
} from '../data/studioData';
import { Tilt3D } from './Tilt3D';

interface DemoShowcaseProps {
  language: Language;
  onSelectDemo: (demo: BusinessDemo) => void;
}

function SystemSchematicVisual({ category }: { category: DemoCategory }) {
  if (category === 'automation') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#0F172A] p-6 text-white">
        <svg viewBox="0 0 320 180" className="h-full w-full max-w-[280px]" aria-hidden="true">
          <rect x="12" y="20" width="110" height="44" rx="8" fill="#1E293B" stroke="#334155" />
          <text x="24" y="39" fill="#94A3B8" fontSize="9" fontFamily="monospace">
            CUSTOMER ENQUIRY
          </text>
          <text x="24" y="54" fill="#F8FAFC" fontSize="11" fontWeight="600">
            Rate List &amp; Menu?
          </text>

          <path d="M122 42 H164 V90 H198" stroke="#3B82F6" strokeWidth="2" fill="none" />
          <circle cx="164" cy="42" r="3" fill="#3B82F6" />

          <rect x="198" y="64" width="110" height="52" rx="8" fill="#1E3A8A" stroke="#3B82F6" />
          <text x="210" y="84" fill="#BFDBFE" fontSize="9" fontFamily="monospace">
            VYAPARWA BOT
          </text>
          <text x="210" y="100" fill="#FFFFFF" fontSize="11" fontWeight="600">
            Catalogue + UPI
          </text>

          <rect x="12" y="114" width="142" height="44" rx="8" fill="#1E293B" stroke="#334155" />
          <text x="24" y="133" fill="#94A3B8" fontSize="9" fontFamily="monospace">
            ORDER QUEUE
          </text>
          <text x="24" y="148" fill="#34D399" fontSize="11" fontWeight="600">
            Order #1042 Confirmed
          </text>
          <path d="M198 98 H172 V136 H154" stroke="#34D399" strokeWidth="2" fill="none" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#0B1F26] p-6 text-white">
      <svg viewBox="0 0 320 180" className="h-full w-full max-w-[280px]" aria-hidden="true">
        <rect x="20" y="18" width="280" height="144" rx="10" fill="#112D36" stroke="#1E4E5A" />
        <text x="36" y="42" fill="#7DD3FC" fontSize="10" fontFamily="monospace">
          CLINIC APPOINTMENT DESK
        </text>
        <line x1="36" y1="54" x2="284" y2="54" stroke="#1E4E5A" />
        <rect x="36" y="68" width="76" height="30" rx="6" fill="#0F766E" />
        <text x="50" y="87" fill="#FFFFFF" fontSize="10" fontWeight="600">
          10:30 AM
        </text>
        <rect x="122" y="68" width="76" height="30" rx="6" fill="#163F4B" stroke="#2D6A7B" />
        <text x="136" y="87" fill="#CBD5E1" fontSize="10">
          12:00 PM
        </text>
        <rect x="208" y="68" width="76" height="30" rx="6" fill="#163F4B" stroke="#2D6A7B" />
        <text x="223" y="87" fill="#CBD5E1" fontSize="10">
          05:30 PM
        </text>
        <text x="36" y="124" fill="#E2E8F0" fontSize="11" fontWeight="600">
          Scaling · Braces · Digital X-Ray
        </text>
        <text x="36" y="142" fill="#94A3B8" fontSize="10">
          Instant WhatsApp Confirmation Sent
        </text>
      </svg>
    </div>
  );
}

export function DemoShowcase({ language, onSelectDemo }: DemoShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | DemoCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllDemos, setShowAllDemos] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDemos = BUSINESS_DEMOS.filter((demo) => {
    const matchesCat = activeFilter === 'all' || demo.category === activeFilter;
    if (!matchesCat) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      demo.name,
      demo.nameHi,
      demo.categoryLabel,
      demo.categoryLabelHi,
      demo.location,
      demo.desc,
      demo.descHi,
      demo.outcome,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const isFilteredOrExpanded =
    activeFilter !== 'all' || normalizedQuery.length > 0 || showAllDemos;

  const visibleDemos = isFilteredOrExpanded ? filteredDemos : filteredDemos.slice(0, 9);

  return (
    <section
      id="demos"
      className="scroll-mt-20 border-t border-neutral-200 py-14 sm:py-20 dark:border-neutral-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-tabular text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              {language === 'hi'
                ? `भारतीय इंडस्ट्री डेमो पोर्टफ़ोलियो · ${BUSINESS_DEMOS.length} लाइव प्रोजेक्ट्स`
                : `Indian Industry Live Demos · ${BUSINESS_DEMOS.length} Interactive Systems`}
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              {language === 'hi'
                ? 'अपने बिज़नेस की कैटेगरी चुनें और लाइव डेमो चलाकर देखें'
                : 'Inspect live websites & WhatsApp workflows built for Indian businesses'}
            </h2>
          </div>

          <div className="w-full max-w-xs shrink-0">
            <label htmlFor="demo-search" className="sr-only">
              {language === 'hi' ? 'डेमो खोजें' : 'Search demos'}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400"
                aria-hidden="true"
              />
              <input
                id="demo-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'जैसे: Tiffin, Saree, IAS, Bakery...'
                    : 'Search Tiffin, Saree, IAS, Clinic...'
                }
                className="min-h-[42px] w-full rounded-xl border border-neutral-300 bg-white pr-3.5 pl-10 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-[#111726] dark:text-white dark:focus:border-[#3B82F6]"
              />
            </div>
          </div>
        </div>

        {/* Top Featured Banner: Vercel Cloud Production Demos */}
        <div className="mt-8 rounded-3xl border border-blue-500/30 bg-gradient-to-br from-[#0c132c] via-[#091124] to-[#040814] p-5 sm:p-7 text-white shadow-2xl">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-400 tracking-wider uppercase">
                  {language === 'hi' ? 'लाइव Vercel क्लाउड डिप्लॉयमेंट' : 'Live Vercel Cloud Ecosystem'}
                </span>
              </div>
              <h3 className="mt-2 text-xl font-display font-extrabold tracking-tight text-white sm:text-2xl">
                {language === 'hi' ? '⚡ 8 लाइव प्रोडक्शन डेमो (डायरेक्ट Vercel वर्किंग ऐप्स)' : '⚡ 8 Live Production Demos (Direct Vercel Working Apps)'}
              </h3>
            </div>
            <p className="text-xs text-neutral-300 max-w-sm">
              {language === 'hi'
                ? 'बेकरी, फार्मेसी, जिम, रेस्टोरेंट, क्लॉथिंग SaaS, विजेट्स और ऑटोमेशन के तैयार लाइव वर्किंग प्रोजेक्ट्स।'
                : 'Production-ready apps for Bakery, Medical, Gym, Dining, Apparel SaaS, Widgets & BakeFlow.'}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Object.entries(VERCEL_ECOSYSTEM_LINKS).map(([key, url]) => {
              const titles: Record<string, { icon: string; en: string; hi: string }> = {
                yashCloth: { icon: '👗', en: 'Yash Cloth House · Saree & Suit', hi: 'यश क्लॉथ हाउस · साड़ी व सूट' },
                bakery: { icon: '🎂', en: 'Bakery & Cake Hub', hi: 'बेकरी व केक हब' },
                medical: { icon: '💊', en: 'Medical & Pharmacy', hi: 'मदान मेडिकोज़ फार्मेसी' },
                gym: { icon: '🏋️', en: 'Gym & Fitness Club', hi: 'जिम व फिटनेस क्लब' },
                restaurant: { icon: '🍽️', en: 'Restaurant & Dining', hi: 'रेस्टोरेंट व डाइनिंग' },
                clothingSaas: { icon: '👔', en: 'Shree Vinayak · Clothing SaaS', hi: 'श्री विनायक · क्लॉथिंग SaaS' },
                widgetDemo: { icon: '⚡', en: 'Interactive Widgets', hi: 'इंटरैक्टिव विजेट्स' },
                bakeflow: { icon: '🥐', en: 'BakeFlow Automation', hi: 'बेकफ़्लो ऑटोमेशन' },
              };
              const t = titles[key] || { icon: '🌐', en: key, hi: key };
              return (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-3.5 transition-all hover:border-blue-400 hover:bg-blue-900/30 hover:scale-[1.02]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{t.icon}</span>
                    <span className="inline-flex items-center text-[10px] font-semibold text-emerald-400">
                      ● Live Vercel
                    </span>
                  </div>
                  <div className="mt-2.5">
                    <h4 className="font-display text-xs font-bold text-white group-hover:text-blue-300">
                      {language === 'hi' ? t.hi : t.en}
                    </h4>
                    <span className="mt-1 flex items-center gap-1 text-[11px] text-blue-400 font-medium">
                      <span>{language === 'hi' ? 'लाइव ऐप खोलें' : 'Open Live App'}</span>
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Functional Segmented Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={language === 'hi' ? 'इंडस्ट्री के अनुसार फ़िल्टर करें' : 'Filter demos by industry'}
            className="flex flex-wrap items-center gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-900"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const active = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                      : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  {language === 'hi' ? cat.hi : cat.en}
                </button>
              );
            })}
          </div>

          <p className="font-tabular text-xs text-neutral-500 dark:text-neutral-400">
            {language === 'hi'
              ? `${visibleDemos.length} / ${filteredDemos.length} डेमो दिख रहे हैं`
              : `Showing ${visibleDemos.length} of ${filteredDemos.length} live demos`}
          </p>
        </div>

        {visibleDemos.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-neutral-200 bg-neutral-50 p-8 text-center dark:border-neutral-800 dark:bg-[#111726]">
            <p className="text-sm text-neutral-600 dark:text-neutral-300">
              {language === 'hi'
                ? 'इस खोज से मिलता-जुलता कोई डेमो नहीं मिला।'
                : 'No live demos matched your search filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
            >
              {language === 'hi' ? 'सभी डेमो रीसेट करें' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleDemos.map((demo) => {
              const hasPhoto = Boolean(demo.imageSrc) && !failedImages[demo.id];

              return (
                <Tilt3D key={demo.id} maxTilt={3.5}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-colors duration-150 hover:border-neutral-300 dark:border-neutral-800 dark:bg-[#111726] dark:shadow-[0_12px_30px_rgba(0,0,0,0.35)] dark:hover:border-neutral-700">
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                      {hasPhoto && demo.imageSrc ? (
                        <img
                          src={demo.imageSrc}
                          alt={`${language === 'hi' ? demo.nameHi : demo.name}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [demo.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <SystemSchematicVisual category={demo.category} />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                          <span>{language === 'hi' ? demo.categoryLabelHi : demo.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{language === 'hi' ? demo.locationHi : demo.location}</span>
                        </div>

                        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                          {language === 'hi' ? demo.nameHi : demo.name}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                          {language === 'hi' ? demo.descHi : demo.desc}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-neutral-100 pt-4 dark:border-neutral-800/80">
                        <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                          {language === 'hi' ? demo.outcomeHi : demo.outcome}
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectDemo(demo)}
                          className="btn-3d-blue mt-3 inline-flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
                        >
                          <span>
                            {language === 'hi' ? 'लाइव डेमो चलाएं' : 'Launch Interactive Demo'}
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </button>

                        {demo.vercelUrl && (
                          <a
                            href={demo.vercelUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-3d-neutral mt-2 inline-flex min-h-[40px] w-full items-center justify-between rounded-xl border border-blue-400/40 bg-blue-50/80 px-4 py-2 text-xs font-semibold text-blue-900 hover:bg-blue-100 whitespace-nowrap dark:border-blue-500/40 dark:bg-blue-950/40 dark:text-blue-200 dark:hover:bg-blue-900/50"
                          >
                            <span className="flex items-center gap-1.5">
                              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                              {language === 'hi'
                                ? '🌐 Vercel लाइव ऐप खोलें'
                                : '🌐 Open Vercel Live App'}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        )}

                        {demo.standaloneUrl && (
                          <a
                            href={demo.standaloneUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-3d-neutral mt-2 inline-flex min-h-[40px] w-full items-center justify-between rounded-xl border border-neutral-300 bg-neutral-50 px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-100 whitespace-nowrap dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
                          >
                            <span>
                              {language === 'hi'
                                ? 'सिंगल HTML पेज खोलें'
                                : 'Open Single HTML Page'}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Tilt3D>
              );
            })}
          </div>
        )}

        {activeFilter === 'all' && normalizedQuery.length === 0 && filteredDemos.length > 9 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllDemos((prev) => !prev)}
              className="btn-3d-neutral inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-neutral-300 bg-white px-6 py-2.5 text-xs font-semibold text-neutral-900 hover:bg-neutral-50 whitespace-nowrap dark:border-neutral-700 dark:bg-[#111726] dark:text-white dark:hover:bg-neutral-800"
            >
              {showAllDemos ? (
                <>
                  <span>
                    {language === 'hi' ? 'कम डेमो दिखाएं' : 'Show Fewer Demos'}
                  </span>
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>
                    {language === 'hi'
                      ? `सभी ${filteredDemos.length} भारतीय बिज़नेस डेमो देखें (${filteredDemos.length - 9} और)`
                      : `View All ${filteredDemos.length} Industry Demos (${filteredDemos.length - 9} More)`}
                  </span>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

