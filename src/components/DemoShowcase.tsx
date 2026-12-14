import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BUSINESS_DEMOS,
  BusinessDemo,
  CATEGORY_FILTERS,
  DemoCategory,
  Language,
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
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const visibleDemos =
    activeFilter === 'all'
      ? BUSINESS_DEMOS
      : BUSINESS_DEMOS.filter((demo) => demo.category === activeFilter);

  return (
    <section
      id="demos"
      className="scroll-mt-20 border-t border-neutral-200 py-14 sm:py-20 dark:border-neutral-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              {language === 'hi' ? 'भारतीय इंडस्ट्री डेमो पोर्टफ़ोलियो' : 'Indian Industry Live Demos'}
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              {language === 'hi'
                ? 'अपने बिज़नेस की कैटेगरी चुनें और लाइव डेमो चलाकर देखें'
                : 'Inspect live websites & WhatsApp workflows built for Indian businesses'}
            </h2>
          </div>

          {/* Functional Segmented Filter Bar */}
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
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                        className="mt-3 inline-flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
                      >
                        <span>
                          {language === 'hi' ? 'लाइव डेमो चलाएं' : 'Launch Interactive Demo'}
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </Tilt3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
