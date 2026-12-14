import { ArrowRight } from 'lucide-react';
import { CAPABILITIES, Language, PROCESS_STEPS } from '../data/studioData';
import { Tilt3D } from './Tilt3D';

interface ServicesAndProcessProps {
  language: Language;
  onRequestService: (serviceTitle: string) => void;
}

export function ServicesAndProcess({ language, onRequestService }: ServicesAndProcessProps) {
  return (
    <>
      {/* Core Capabilities — Asymmetric 3D Bento Grid */}
      <section id="services" className="scroll-mt-20 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                {language === 'hi' ? 'डिजिटल मार्केटिंग सेवाएं' : 'Digital Marketing Services'}
              </p>
              <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
                {language === 'hi'
                  ? 'भारतीय लोकल बिज़नेस के लिए एंड-टू-एंड डिजिटल ग्रोथ सिस्टम'
                  : 'End-to-end growth infrastructure built for Indian businesses'}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                {language === 'hi'
                  ? 'वेबसाइट डिज़ाइन से लेकर Google Maps और WhatsApp ऑटोमेशन तक — हर सर्विस सीधे ग्राहक पूछताछ बढ़ाने के लिए बनाई गई है।'
                  : 'Every asset—website, Google profile, social reels, and WhatsApp pipeline—connects directly to phone calls and customer orders.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onRequestService(
                  language === 'hi'
                    ? 'कम्प्लीट ग्रोथ इंजन (वेबसाइट + विज्ञापन + WhatsApp)'
                    : 'Complete Growth Engine (Website + Ads + WhatsApp)'
                )
              }
              className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-xl border border-neutral-300 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-50 whitespace-nowrap shrink-0 dark:border-neutral-700 dark:bg-[#111726] dark:text-white dark:hover:bg-neutral-800"
            >
              <span>
                {language === 'hi' ? 'कस्टम प्रपोज़ल मांगें' : 'Request Service Proposal'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <Tilt3D
                key={cap.number}
                maxTilt={3}
                className={cap.spanTwo ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <article className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-colors duration-150 hover:border-neutral-300 dark:border-neutral-800 dark:bg-[#111726] dark:shadow-[0_12px_30px_rgba(0,0,0,0.35)] dark:hover:border-neutral-700">
                  <div>
                    <span className="font-tabular text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                      {cap.number}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                      {language === 'hi' ? cap.titleHi : cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {language === 'hi' ? cap.summaryHi : cap.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4 dark:border-neutral-800/80">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
                      {(language === 'hi' ? cap.deliverablesHi : cap.deliverables).map((item, idx) => (
                        <span key={item} className="inline-flex items-center gap-2">
                          {idx > 0 && <span aria-hidden="true">·</span>}
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onRequestService(language === 'hi' ? cap.titleHi : cap.title)
                      }
                      className="text-xs font-semibold text-[#1D4ED8] underline-offset-4 hover:underline whitespace-nowrap shrink-0 dark:text-[#60A5FA]"
                    >
                      {language === 'hi' ? 'शुरू करें' : 'Enquire'}
                    </button>
                  </div>
                </article>
              </Tilt3D>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial 4-Step Process */}
      <section
        id="process"
        className="scroll-mt-20 border-t border-neutral-200 bg-[#F2F4F8] py-14 sm:py-20 dark:border-neutral-800 dark:bg-[#0B101B]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                {language === 'hi' ? 'कार्य प्रणाली' : 'Campaign Execution Process'}
              </p>
              <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
                {language === 'hi'
                  ? 'ऑडिट से लॉन्च तक चार स्पष्ट चरण'
                  : 'From local audit to live campaigns in four stages'}
              </h2>
            </div>
            <p className="max-w-sm text-sm text-neutral-600 dark:text-neutral-400">
              {language === 'hi'
                ? 'कोई जटिल टेक्निकल भाषा नहीं — हर सप्ताह स्पष्ट डिलीवरी और सीधी बातचीत।'
                : 'Plain-language milestones, direct WhatsApp updates, and measurable weekly progress.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-neutral-300 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-neutral-800">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="flex flex-col">
                <span className="font-tabular text-sm font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-neutral-950 dark:text-white">
                  {language === 'hi' ? step.titleHi : step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {language === 'hi' ? step.descHi : step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
