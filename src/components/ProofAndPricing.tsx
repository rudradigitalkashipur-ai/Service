import { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CASE_STUDIES,
  CLIENT_REVIEWS,
  Language,
  PRICING_PLANS,
  PricingPlan,
  STUDIO_FAQS,
} from '../data/studioData';
import { Tilt3D } from './Tilt3D';

interface ProofAndPricingProps {
  language: Language;
  onSelectPlan: (plan: PricingPlan) => void;
}

export function ProofAndPricing({ language, onSelectPlan }: ProofAndPricingProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(STUDIO_FAQS[0].id);

  return (
    <>
      {/* Proof of Impact & Client Testimonials */}
      <section
        id="results"
        className="scroll-mt-20 border-t border-neutral-200 bg-[#F2F4F8] py-14 sm:py-20 dark:border-neutral-800 dark:bg-[#0B101B]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              {language === 'hi' ? 'परिणाम और ग्राहक अनुभव' : 'Measured Campaign Outcomes'}
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              {language === 'hi'
                ? 'भारतीय लोकल बिज़नेस में स्पष्ट और मापने योग्य ग्रोथ'
                : 'Verified client outcomes across hospitality, retail, and coaching'}
            </h2>
          </div>

          {/* Quantified Case Study Cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <Tilt3D key={cs.id} maxTilt={3}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] dark:border-neutral-800 dark:bg-[#111726] dark:shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                      <span>{language === 'hi' ? cs.sectorHi : cs.sector}</span>
                      <span aria-hidden="true">·</span>
                      <span>{language === 'hi' ? cs.timeframeHi : cs.timeframe}</span>
                    </div>
                    <div className="font-tabular mt-3 font-display text-2xl font-bold tracking-tight text-[#1D4ED8] dark:text-[#60A5FA]">
                      {language === 'hi' ? cs.metricHi : cs.metric}
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-neutral-950 dark:text-white">
                      {language === 'hi' ? cs.clientHi : cs.client}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {language === 'hi' ? cs.detailHi : cs.detail}
                    </p>
                  </div>
                </div>
              </Tilt3D>
            ))}
          </div>

          {/* Attributable Testimonials separated by clean hairline rules */}
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-neutral-300 pt-10 md:grid-cols-3 dark:border-neutral-800">
            {CLIENT_REVIEWS.map((review) => (
              <blockquote key={review.id} className="flex flex-col justify-between">
                <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  &ldquo;{language === 'hi' ? review.quoteHi : review.quote}&rdquo;
                </p>
                <footer className="mt-5 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                  <div className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
                    {language === 'hi' ? review.nameHi : review.name}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {language === 'hi' ? review.roleHi : review.role} ·{' '}
                    {language === 'hi' ? review.organizationHi : review.organization}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Growth Packages */}
      <section
        id="pricing"
        className="scroll-mt-20 border-t border-neutral-200 py-14 sm:py-20 dark:border-neutral-800"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              {language === 'hi' ? 'कस्टम डिजिटल मार्केटिंग पैकेज' : 'Custom Growth Packages'}
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              {language === 'hi'
                ? 'आपके बिज़नेस के लक्ष्य और ज़रूरत के अनुसार कस्टम पैकेज'
                : 'Flexible custom packages tailored for your Indian business'}
            </h2>
            <p className="mt-3 text-base text-neutral-600 dark:text-neutral-300">
              {language === 'hi'
                ? 'कोई फिक्स्ड बाध्यता नहीं — अपने बिज़नेस के आकार और बजट के अनुसार कस्टम कोटेशन प्राप्त करें।'
                : 'Custom pricing based on your city, campaign scope, and business goals—no fixed lock-ins or hidden fees.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => (
              <Tilt3D key={plan.id} maxTilt={3.5}>
                <div
                  className={`flex h-full flex-col justify-between rounded-2xl border p-6 shadow-[0_10px_28px_rgba(15,23,42,0.05)] sm:p-7 dark:shadow-[0_14px_36px_rgba(0,0,0,0.4)] ${
                    plan.recommended
                      ? 'border-[#1D4ED8] bg-white dark:border-[#3B82F6] dark:bg-[#111726]'
                      : 'border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#111726]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                        {language === 'hi' ? plan.nameHi : plan.name}
                      </h3>
                      {plan.recommended && (
                        <span className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                          {language === 'hi' ? 'सबसे लोकप्रिय' : 'Recommended'}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-display text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
                        {language === 'hi' ? plan.priceHi : plan.price}
                      </span>
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">
                        {language === 'hi' ? plan.periodHi : plan.period}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {language === 'hi' ? plan.summaryHi : plan.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-neutral-100 pt-5 dark:border-neutral-800">
                      {(language === 'hi' ? plan.featuresHi : plan.features).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan)}
                    className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap ${
                      plan.recommended
                        ? 'btn-3d-blue bg-[#1D4ED8] text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]'
                        : 'btn-3d-neutral border border-neutral-300 bg-neutral-50 text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800'
                    }`}
                  >
                    {language === 'hi' ? plan.ctaHi : plan.ctaEn}
                  </button>
                </div>
              </Tilt3D>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div id="faq" className="mt-16 scroll-mt-24 border-t border-neutral-200 pt-12 dark:border-neutral-800">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                {language === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
                {language === 'hi'
                  ? 'वेबसाइट, कस्टम कोट और ऑटोमेशन से जुड़े सवाल'
                  : 'Answers on timelines, custom quotes & bilingual delivery'}
              </h3>
            </div>

            <div className="mt-8 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-[#111726]">
              {STUDIO_FAQS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span className="font-display text-sm font-semibold text-neutral-950 sm:text-base dark:text-white">
                        {language === 'hi' ? item.qHi : item.qEn}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm leading-relaxed text-neutral-600 sm:px-6 dark:text-neutral-300">
                        {language === 'hi' ? item.aHi : item.aEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Consultation CTA Band */}
          <div className="mt-14 rounded-2xl border border-neutral-200 bg-[#0F172A] p-8 text-center text-white shadow-[0_18px_45px_rgba(15,23,42,0.18)] sm:p-10 dark:border-indigo-500/30 dark:bg-[#0D162C]">
            <p className="text-xs font-semibold text-[#FACC15]">
              {language === 'hi' ? 'शुरू करने के लिए तैयार हैं?' : 'Ready to Grow?'}
            </p>
            <h3 className="mt-2 text-balance font-display text-2xl font-bold text-white sm:text-3xl">
              {language === 'hi'
                ? 'आज ही अपनी Digital Growth Journey शुरू करें'
                : 'Start Your Digital Growth Journey Today'}
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-300">
              {language === 'hi'
                ? 'पहला डिजिटल मार्केटिंग ऑडिट और कंसल्टेशन बिल्कुल मुफ़्त है। सीधा WhatsApp मैसेज भेजें या नीचे फ़ॉर्म भरें।'
                : 'Your initial growth audit and strategy consultation is free. Message our Kashipur desk on WhatsApp or complete the enquiry form below.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  language === 'hi'
                    ? 'नमस्ते Shivay Growth Studio! मुझे अपने बिज़नेस के लिए मुफ़्त डिजिटल मार्केटिंग कंसल्टेशन चाहिए।'
                    : 'Hello Shivay Growth Studio, I want a free digital marketing consultation for my business.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-amber inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#FACC15] px-6 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-[#EAB308] whitespace-nowrap shrink-0"
              >
                <span>
                  {language === 'hi' ? 'WhatsApp पर बात करें' : 'Chat on WhatsApp Now'}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

