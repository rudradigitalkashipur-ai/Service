import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_SEARCH_URL,
  INDIAN_BUSINESS_TYPES,
  INDIAN_SERVICE_OPTIONS,
  Language,
  PricingPlan,
  STUDIO_EMAIL,
  STUDIO_HOURS,
  STUDIO_HOURS_HI,
  STUDIO_LOCATION,
  STUDIO_LOCATION_HI,
  STUDIO_PHONE_ALT,
  STUDIO_PHONE_DISPLAY,
  WHATSAPP_BUSINESS,
  WHATSAPP_PERSONAL,
} from '../data/studioData';

interface ContactSectionProps {
  language: Language;
  preselectedDemoName: string;
  preselectedPlan: PricingPlan | null;
  preselectedService: string;
}

interface FormErrors {
  ownerName?: string;
  businessName?: string;
  phone?: string;
  service?: string;
}

export function ContactSection({
  language,
  preselectedDemoName,
  preselectedPlan,
  preselectedService,
}: ContactSectionProps) {
  const [ownerName, setOwnerName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessTypeIdx, setBusinessTypeIdx] = useState(0);
  const [service, setService] = useState(INDIAN_SERVICE_OPTIONS[0].en);
  const [notes, setNotes] = useState('');
  const [selectedPlanName, setSelectedPlanName] = useState('');
  const [referenceDemo, setReferenceDemo] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedDemoName) {
      setReferenceDemo(preselectedDemoName);
      setSubmittedSummary(null);
    }
  }, [preselectedDemoName]);

  useEffect(() => {
    if (preselectedPlan) {
      const label =
        language === 'hi'
          ? `${preselectedPlan.nameHi} (${preselectedPlan.priceHi})`
          : `${preselectedPlan.name} (${preselectedPlan.price})`;
      setSelectedPlanName(label);
      setSubmittedSummary(null);
    }
  }, [preselectedPlan, language]);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmittedSummary(null);
    }
  }, [preselectedService]);

  function validate(): boolean {
    const next: FormErrors = {};
    if (ownerName.trim().length < 2) {
      next.ownerName =
        language === 'hi' ? 'कृपया अपना पूरा नाम लिखें।' : 'Please enter your full name.';
    }
    if (businessName.trim().length < 2) {
      next.businessName =
        language === 'hi'
          ? 'कृपया अपने बिज़नेस या दुकान का नाम लिखें।'
          : 'Please enter your business or shop name.';
    }
    const digits = phone.replace(/[^\d]/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.phone =
        language === 'hi'
          ? 'कृपया मान्य 10-अंकों का मोबाइल / WhatsApp नंबर दर्ज करें।'
          : 'Enter a valid 10-digit WhatsApp or mobile number.';
    }
    if (!service) {
      next.service =
        language === 'hi' ? 'कृपया एक सर्विस चुनें।' : 'Please select a service.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const chosenType = INDIAN_BUSINESS_TYPES[businessTypeIdx] ?? INDIAN_BUSINESS_TYPES[0];
    const summary = [
      language === 'hi'
        ? 'नया ऑडिट अनुरोध — Shivay Growth Studio'
        : 'New Growth Audit Request — Shivay Growth Studio',
      `${language === 'hi' ? 'नाम' : 'Name'}: ${ownerName.trim()}`,
      `${language === 'hi' ? 'मोबाइल / WhatsApp' : 'Phone'}: ${phone.trim()}`,
      `${language === 'hi' ? 'बिज़नेस' : 'Business'}: ${businessName.trim()} (${
        language === 'hi' ? chosenType.hi : chosenType.en
      })`,
      `${language === 'hi' ? 'आवश्यक सेवा' : 'Service'}: ${service}`,
      selectedPlanName
        ? `${language === 'hi' ? 'चुना गया पैकेज' : 'Selected Plan'}: ${selectedPlanName}`
        : '',
      referenceDemo
        ? `${language === 'hi' ? 'डेमो संदर्भ' : 'Reference Demo'}: ${referenceDemo}`
        : '',
      notes.trim() ? `${language === 'hi' ? 'संदेश' : 'Notes'}: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedSummary(summary);
    setCopied(false);
  }

  async function handleCopy() {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-neutral-200 bg-[#F2F4F8] py-14 sm:py-20 dark:border-neutral-800 dark:bg-[#0B101B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
            {language === 'hi' ? 'संपर्क और मुफ़्त डिजिटल ऑडिट' : 'Request Free Growth Audit'}
          </p>
          <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            {language === 'hi'
              ? 'अपने बिज़नेस के लिए मुफ़्त डिजिटल मार्केटिंग ऑडिट बुक करें'
              : 'Book a free digital marketing audit for your Indian business'}
          </h2>
          <p className="mt-3 text-base text-neutral-600 dark:text-neutral-300">
            {language === 'hi'
              ? 'नीचे जानकारी भरें और सीधे WhatsApp या कॉल पर हमारे काशीपुर स्टूडियो से बात करें।'
              : 'Share your shop or institute details below to get a tailored action plan directly on WhatsApp.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Lead Capture Form */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.05)] sm:p-8 lg:col-span-7 dark:border-neutral-800 dark:bg-[#111726]">
            {(selectedPlanName || referenceDemo) && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-xs text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                <div>
                  {selectedPlanName && (
                    <span>
                      {language === 'hi' ? 'पैकेज: ' : 'Plan: '}
                      {selectedPlanName}
                    </span>
                  )}
                  {selectedPlanName && referenceDemo && <span className="mx-2">·</span>}
                  {referenceDemo && (
                    <span>
                      {language === 'hi' ? 'डेमो संदर्भ: ' : 'Demo: '}
                      {referenceDemo}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlanName('');
                    setReferenceDemo('');
                  }}
                  className="font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
                >
                  {language === 'hi' ? 'हटाएं' : 'Clear'}
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="owner-name"
                    className="block text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                  >
                    {language === 'hi' ? 'आपका पूरा नाम *' : 'Your Full Name *'}
                  </label>
                  <input
                    id="owner-name"
                    type="text"
                    value={ownerName}
                    onChange={(e) => {
                      setOwnerName(e.target.value);
                      if (errors.ownerName) setErrors((p) => ({ ...p, ownerName: undefined }));
                    }}
                    placeholder={language === 'hi' ? 'जैसे: राजेश शर्मा' : 'e.g. Rajesh Sharma'}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:focus:border-[#3B82F6]"
                  />
                  {errors.ownerName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.ownerName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="whatsapp-phone"
                    className="block text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                  >
                    {language === 'hi' ? 'WhatsApp / मोबाइल नंबर *' : 'WhatsApp / Mobile *'}
                  </label>
                  <input
                    id="whatsapp-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="+91 92596 38078"
                    className="font-tabular mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:focus:border-[#3B82F6]"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="business-name"
                    className="block text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                  >
                    {language === 'hi' ? 'बिज़नेस / दुकान का नाम *' : 'Business / Shop Name *'}
                  </label>
                  <input
                    id="business-name"
                    type="text"
                    value={businessName}
                    onChange={(e) => {
                      setBusinessName(e.target.value);
                      if (errors.businessName)
                        setErrors((p) => ({ ...p, businessName: undefined }));
                    }}
                    placeholder={
                      language === 'hi' ? 'जैसे: प्रकाश मार्ट काशीपुर' : 'e.g. Prakash Mart Kashipur'
                    }
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:focus:border-[#3B82F6]"
                  />
                  {errors.businessName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.businessName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="business-type"
                    className="block text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                  >
                    {language === 'hi' ? 'बिज़नेस श्रेणी' : 'Business Category'}
                  </label>
                  <select
                    id="business-type"
                    value={businessTypeIdx}
                    onChange={(e) => setBusinessTypeIdx(Number(e.target.value))}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:focus:border-[#3B82F6]"
                  >
                    {INDIAN_BUSINESS_TYPES.map((type, idx) => (
                      <option key={type.en} value={idx}>
                        {language === 'hi' ? type.hi : type.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="service-needed"
                  className="block text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                >
                  {language === 'hi' ? 'आवश्यक डिजिटल मार्केटिंग सेवा *' : 'Primary Service Needed *'}
                </label>
                <select
                  id="service-needed"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:focus:border-[#3B82F6]"
                >
                  {INDIAN_SERVICE_OPTIONS.map((opt) => {
                    const label = language === 'hi' ? opt.hi : opt.en;
                    return (
                      <option key={opt.en} value={label}>
                        {label}
                      </option>
                    );
                  })}
                  {preselectedService &&
                    !INDIAN_SERVICE_OPTIONS.some(
                      (o) => o.en === preselectedService || o.hi === preselectedService
                    ) && <option value={preselectedService}>{preselectedService}</option>}
                </select>
              </div>

              <div>
                <label
                  htmlFor="project-notes"
                  className="block text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                >
                  {language === 'hi'
                    ? 'आपका शहर व बिज़नेस लक्ष्य (वैकल्पिक)'
                    : 'Your City & Growth Goals (Optional)'}
                </label>
                <textarea
                  id="project-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    language === 'hi'
                      ? 'जैसे: काशीपुर में हमारा रेस्टोरेंट है, हमें वेबसाइट, रील्स और WhatsApp ऑर्डर सिस्टम चाहिए...'
                      : 'e.g. We run a saree showroom in Kashipur and want Instagram reels, Google Maps ranking, and a catalogue site...'
                  }
                  className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:focus:border-[#3B82F6]"
                />
              </div>

              <button
                type="submit"
                className="btn-3d-blue inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'मुफ़्त ऑडिट अनुरोध भेजें'
                    : 'Generate Free Audit Request'}
                </span>
              </button>
            </form>

            {submittedSummary && (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-800/60 dark:bg-emerald-950/30">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'आपका अनुरोध तैयार है — इसे सीधे WhatsApp पर भेजें:'
                      : 'Request Ready — Send Directly to Shivay Growth Studio:'}
                  </span>
                </div>
                <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-emerald-200/80 bg-white p-3 font-sans text-xs text-neutral-800 dark:border-emerald-900/50 dark:bg-neutral-950 dark:text-neutral-200">
                  {submittedSummary}
                </pre>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB]"
                  >
                    <span>
                      {language === 'hi' ? 'WhatsApp पर भेजें' : 'Send via WhatsApp'}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {copied
                        ? language === 'hi'
                          ? 'कॉपी हो गया'
                          : 'Copied'
                        : language === 'hi'
                          ? 'सारांश कॉपी करें'
                          : 'Copy Summary'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Direct Studio Details & Kashipur Map */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#111726]">
              <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                {language === 'hi' ? 'स्टूडियो संपर्क डेस्क (काशीपुर)' : 'Direct Studio Desk'}
              </h3>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-neutral-500 dark:text-neutral-400">
                      {language === 'hi'
                        ? 'WhatsApp बिज़नेस व डायरेक्ट कॉल'
                        : 'WhatsApp Business & Direct Call'}
                    </dt>
                    <dd className="font-tabular mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-semibold text-neutral-950 dark:text-white">
                      <a href={`tel:+${WHATSAPP_BUSINESS}`} className="hover:underline">
                        {STUDIO_PHONE_DISPLAY}
                      </a>
                      <span className="text-neutral-400" aria-hidden="true">·</span>
                      <a href={`tel:+${WHATSAPP_PERSONAL}`} className="hover:underline">
                        {STUDIO_PHONE_ALT}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-neutral-500 dark:text-neutral-400">
                      {language === 'hi' ? 'आधिकारिक ईमेल' : 'Official Email'}
                    </dt>
                    <dd className="mt-0.5 font-medium text-neutral-950 dark:text-white">
                      <a href={`mailto:${STUDIO_EMAIL}`} className="hover:underline">
                        {STUDIO_EMAIL}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-neutral-500 dark:text-neutral-400">
                      {language === 'hi' ? `कार्यालय पता · ${STUDIO_HOURS_HI}` : `Office Address · ${STUDIO_HOURS}`}
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {language === 'hi' ? STUDIO_LOCATION_HI : STUDIO_LOCATION}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Embedded Kashipur Map */}
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#111726]">
              <iframe
                title={
                  language === 'hi'
                    ? 'शिवाय ग्रोथ स्टूडियो काशीपुर लोकेशन'
                    : 'Shivay Growth Studio Kashipur Location'
                }
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                className="h-56 w-full border-0"
              />
              <div className="flex items-center justify-between border-t border-neutral-200 px-5 py-3 text-xs dark:border-neutral-800">
                <span className="text-neutral-600 dark:text-neutral-400">
                  {language === 'hi' ? 'शुगर फ़ैक्टरी रोड, काशीपुर' : 'Sugar Factory Road, Kashipur'}
                </span>
                <a
                  href={GOOGLE_MAPS_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
                >
                  <span>{language === 'hi' ? 'Google Maps में खोलें' : 'Open in Maps'}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
