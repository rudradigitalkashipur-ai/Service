import { useState } from 'react';
import {
  ArrowRight,
  BellRing,
  Bot,
  Cake,
  CalendarCheck,
  Check,
  Copy,
  ExternalLink,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, Language } from '../data/studioData';
import { Tilt3D } from './Tilt3D';

export const AUTOMATION_PORTAL_URL = 'https://shivay-tyye.netlify.app/';

interface AutomationSuiteSectionProps {
  language: Language;
  onBookAutomation: (serviceLabel: string) => void;
}

type AutomationTab = 'bot' | 'upi' | 'pipeline' | 'partypilot';
type BusinessPresetKey = 'kirana' | 'tiffin' | 'coaching' | 'clinic';

interface PresetConfig {
  labelEn: string;
  labelHi: string;
  businessName: string;
  businessNameHi: string;
  upiId: string;
  sampleAmount: string;
  sampleCustomer: string;
  welcomeEn: string;
  welcomeHi: string;
  replies: Record<'catalogue' | 'book' | 'payment' | 'timings', { en: string; hi: string }>;
}

const PRESETS: Record<BusinessPresetKey, PresetConfig> = {
  kirana: {
    labelEn: 'Kirana & Mart',
    labelHi: 'किराना व मार्ट',
    businessName: 'Prakash Mart Kashipur',
    businessNameHi: 'प्रकाश मार्ट काशीपुर',
    upiId: 'prakashmart@okaxis',
    sampleAmount: '1250',
    sampleCustomer: 'अमित वर्मा (Amit Verma)',
    welcomeEn:
      'Namaste! Welcome to Prakash Mart Kashipur. Tap a keyword below to test our instant WhatsApp reply:',
    welcomeHi:
      'नमस्ते! प्रकाश मार्ट काशीपुर में आपका स्वागत है। ऑटोमेटेड WhatsApp जवाब टेस्ट करने के लिए नीचे बटन दबाएं:',
    replies: {
      catalogue: {
        en: 'Today Rate List: Basic Monthly Ration ₹799 · Family Pack ₹1,399 · Fresh Veggie Box ₹280. Reply with pack name to order.',
        hi: 'आज की रेट लिस्ट: बेसिक राशन कॉम्बो ₹799 · फ़ैमिली पैक ₹1,399 · ताज़ा सब्ज़ी बॉक्स ₹280। ऑर्डर के लिए पैक का नाम लिखें।',
      },
      book: {
        en: 'Home Delivery Slot Open: Same-day dispatch across Kashipur within 60 mins. Share your Mohalla & order list.',
        hi: 'होम डिलीवरी स्लॉट खुला है: काशीपुर में 60 मिनट में डिलीवरी। कृपया अपना मोहल्ला व सामान की लिस्ट भेजें।',
      },
      payment: {
        en: 'Pay securely via UPI ID: prakashmart@okaxis (GPay / PhonePe / Paytm) or Cash on Delivery.',
        hi: 'सुरक्षित UPI पेमेंट करें: prakashmart@okaxis (GPay / PhonePe / Paytm) या कैश ऑन डिलीवरी उपलब्ध है।',
      },
      timings: {
        en: 'Store Hours: Daily 8:00 AM to 10:00 PM · Sugar Factory Road, Kashipur.',
        hi: 'दुकान का समय: रोज़ सुबह 8:00 से रात 10:00 बजे तक · शुगर फ़ैक्टरी रोड, काशीपुर।',
      },
    },
  },
  tiffin: {
    labelEn: 'Tiffin & Restaurant',
    labelHi: 'टिफ़िन व रेस्टोरेंट',
    businessName: 'Weekend Kitchen & Tiffin',
    businessNameHi: 'वीकेंड किचन व टिफ़िन',
    upiId: 'weekendkitchen@ybl',
    sampleAmount: '2400',
    sampleCustomer: 'रोहित बिष्ट (Rohit Bisht)',
    welcomeEn:
      'Namaste! Welcome to Weekend Kitchen Kashipur. Test how automated menu & tiffin renewals work:',
    welcomeHi:
      'नमस्ते! वीकेंड किचन काशीपुर में आपका स्वागत है। ऑटोमेटेड मेन्यू व टिफ़िन रिन्यूअल टेस्ट करें:',
    replies: {
      catalogue: {
        en: 'Today Special: Home Veg Thali ₹160 · Weekend Family Feast ₹499 · 26-Day Monthly Tiffin ₹2,400.',
        hi: 'आज का स्पेशल: घर वाली वेज थाली ₹160 · फैमिली कॉम्बो ₹499 · 26-दिन मंथली टिफ़िन ₹2,400।',
      },
      book: {
        en: 'Your Lunch/Dinner Tiffin slot is ready! Confirm Lunch (1:00 PM) or Dinner (8:00 PM) delivery address.',
        hi: 'लंच/डिनर टिफ़िन बुकिंग के लिए कृपया समय (दोपहर 1 बजे / रात 8 बजे) और डिलीवरी पता भेजें।',
      },
      payment: {
        en: 'Monthly Tiffin UPI: weekendkitchen@ybl · Share screenshot after payment to activate auto-renewal.',
        hi: 'मंथली टिफ़िन UPI: weekendkitchen@ybl · पेमेंट के बाद स्क्रीनशॉट भेजें, आपकी सब्सक्रिप्शन तुरंत रिन्यू हो जाएगी।',
      },
      timings: {
        en: 'Kitchen Hours: Mon–Sun 9:00 AM to 10:30 PM · Direct 0% Commission Delivery.',
        hi: 'किचन समय: रोज़ सुबह 9:00 से रात 10:30 बजे तक · बिना किसी ऐप कमीशन के सीधी डिलीवरी।',
      },
    },
  },
  coaching: {
    labelEn: 'Coaching & Academy',
    labelHi: 'कोचिंग व एकेडमी',
    businessName: 'Diksha Classes Kashipur',
    businessNameHi: 'दीक्षा क्लासेस काशीपुर',
    upiId: 'dikshaclasses@icici',
    sampleAmount: '1500',
    sampleCustomer: 'प्रिया रावत (Priya Rawat)',
    welcomeEn:
      'Namaste from Diksha Classes! Test instant student counselling, fee structure & demo batch booking:',
    welcomeHi:
      'दीक्षा क्लासेस में नमस्ते! छात्रों के लिए ऑटोमेटेड काउंसलिंग, फ़ीस और डेमो क्लास बुकिंग टेस्ट करें:',
    replies: {
      catalogue: {
        en: 'Active Batches: Class 9–12 Board Foundation (₹1,500/mo) · UPSC/UKPSC Integrated (₹4,500/mo).',
        hi: 'सक्रिय बैच: कक्षा 9–12 बोर्ड फाउंडेशन (₹1,500/माह) · UPSC/UKPSC इंटीग्रेटेड (₹4,500/माह)।',
      },
      book: {
        en: '3-Day Free Demo Pass Reserved! Reply with Student Name & Class to receive classroom schedule.',
        hi: '3-दिन का मुफ़्त डेमो पास तैयार है! बैच टाइमिंग पाने के लिए छात्र का नाम व कक्षा लिखकर भेजें।',
      },
      payment: {
        en: 'Monthly Tuition UPI: dikshaclasses@icici · Automated digital fee receipt is generated immediately.',
        hi: 'मासिक फ़ीस UPI: dikshaclasses@icici · पेमेंट के तुरंत बाद ऑटोमेटेड डिजिटल रसीद भेजी जाती है।',
      },
      timings: {
        en: 'Morning Batch: 7:00 AM – 10:00 AM · Evening Batch: 3:30 PM – 7:30 PM.',
        hi: 'मॉर्निंग बैच: सुबह 7:00 – 10:00 · ईवनिंग बैच: दोपहर 3:30 – शाम 7:30 बजे।',
      },
    },
  },
  clinic: {
    labelEn: 'Clinic & Salon',
    labelHi: 'क्लिनिक व सैलून',
    businessName: 'SmileCare Dental Kashipur',
    businessNameHi: 'स्माइलकेयर डेंटल काशीपुर',
    upiId: 'smilecare@hdfcbank',
    sampleAmount: '600',
    sampleCustomer: 'संजय जोशी (Sanjay Joshi)',
    welcomeEn:
      'Welcome to SmileCare Dental Clinic. Test instant patient slot booking & treatment fee replies:',
    welcomeHi:
      'स्माइलकेयर डेंटल क्लिनिक में स्वागत है। मरीज़ों के लिए ऑटोमेटेड स्लॉट बुकिंग टेस्ट करें:',
    replies: {
      catalogue: {
        en: 'Consultation & Checkup ₹300 · Complete Ultrasonic Scaling ₹600 · Braces Assessment Available.',
        hi: 'डॉक्टर परामर्श ₹300 · अल्ट्रासोनिक स्केलिंग व सफाई ₹600 · ब्रेसेस जांच उपलब्ध।',
      },
      book: {
        en: 'Available Today: 10:30 AM, 12:15 PM, and 5:30 PM. Reply with your preferred time to lock the slot.',
        hi: 'आज के उपलब्ध स्लॉट: सुबह 10:30, दोपहर 12:15 और शाम 5:30 बजे। अपना समय चुनकर भेजें।',
      },
      payment: {
        en: 'Clinic UPI: smilecare@hdfcbank · Pay at clinic reception or confirm priority slot online.',
        hi: 'क्लिनिक UPI: smilecare@hdfcbank · रिसेप्शन पर पेमेंट करें या ऑनलाइन स्लॉट कन्फर्म करें।',
      },
      timings: {
        en: 'Clinic Timings: Mon–Sat 10:00 AM – 2:00 PM & 4:30 PM – 8:00 PM.',
        hi: 'क्लिनिक समय: सोम–शनि सुबह 10:00 – 2:00 व शाम 4:30 – 8:00 बजे।',
      },
    },
  },
};

interface LeadRow {
  id: string;
  customer: string;
  customerHi: string;
  city: string;
  cityHi: string;
  need: string;
  needHi: string;
  value: number;
  stage: 'new' | 'booked' | 'paid';
}

const INITIAL_LEADS: LeadRow[] = [
  {
    id: 'ld-1',
    customer: 'Rajesh Sharma',
    customerHi: 'राजेश शर्मा',
    city: 'Kashipur',
    cityHi: 'काशीपुर',
    need: 'Family Table (6 Guests)',
    needHi: 'फ़ैमिली टेबल (6 मेहमान)',
    value: 1920,
    stage: 'booked',
  },
  {
    id: 'ld-2',
    customer: 'Meera Joshi',
    customerHi: 'मीरा जोशी',
    city: 'Rudrapur',
    cityHi: 'रुद्रपुर',
    need: 'Bridal Saree Trial',
    needHi: 'ब्राइडल साड़ी ट्रायल',
    value: 8500,
    stage: 'new',
  },
  {
    id: 'ld-3',
    customer: 'Ankit Bisht',
    customerHi: 'अंकित बिष्ट',
    city: 'Ramnagar',
    cityHi: 'रामनगर',
    need: 'Monthly Tiffin Plan',
    needHi: 'मंथली टिफ़िन प्लान',
    value: 2400,
    stage: 'paid',
  },
];

export function AutomationSuiteSection({
  language,
  onBookAutomation,
}: AutomationSuiteSectionProps) {
  const [activeTab, setActiveTab] = useState<AutomationTab>('bot');
  const [presetKey, setPresetKey] = useState<BusinessPresetKey>('kirana');
  const [activeReplyKey, setActiveReplyKey] = useState<'catalogue' | 'book' | 'payment' | 'timings'>('catalogue');
  const [customQuery, setCustomQuery] = useState('');
  const [customChatLog, setCustomChatLog] = useState<{ q: string; a: string } | null>(null);

  // UPI Reminder State
  const [custName, setCustName] = useState(PRESETS.kirana.sampleCustomer);
  const [dueAmount, setDueAmount] = useState(PRESETS.kirana.sampleAmount);
  const [upiId, setUpiId] = useState(PRESETS.kirana.upiId);
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Pipeline State
  const [leads, setLeads] = useState<LeadRow[]>(INITIAL_LEADS);

  // PartyPilot Bakery Automation State
  const [cakeFlavor, setCakeFlavor] = useState('Belgian Chocolate');
  const [cakeWeight, setCakeWeight] = useState<'0.5' | '1' | '1.5' | '2'>('1');
  const [cakeMessage, setCakeMessage] = useState('Happy Birthday Aarav');
  const [includeBouquet, setIncludeBouquet] = useState(true);
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('delivery');

  const preset = PRESETS[presetKey];

  const weightPriceMap: Record<'0.5' | '1' | '1.5' | '2', number> = {
    '0.5': 350,
    '1': 650,
    '1.5': 950,
    '2': 1250,
  };
  const partyEstimate = weightPriceMap[cakeWeight] + (includeBouquet ? 350 : 0);
  const partyOrderSummary =
    language === 'hi'
      ? `पार्टीपायलट ऑर्डर — देवीदास बेकर्स (काशीपुर)\nकेक फ़्लेवर: ${cakeFlavor}\nवज़न: ${cakeWeight} Kg\nकेक पर नाम/संदेश: ${cakeMessage || 'कोई नहीं'}\nबुके व पार्टी पैक: ${includeBouquet ? 'हाँ (+₹350)' : 'नहीं'}\nमोड: ${fulfillment === 'delivery' ? 'होम डिलीवरी (काशीपुर)' : 'स्टोर पिकअप'}\nअनुमानित राशि: ₹${partyEstimate}`
      : `PartyPilot Order — Devidass Bakers (Kashipur)\nFlavour: ${cakeFlavor}\nWeight: ${cakeWeight} Kg\nMessage on Cake: ${cakeMessage || 'None'}\nFresh Bouquet & Party Pack: ${includeBouquet ? 'Yes (+₹350)' : 'No'}\nMode: ${fulfillment === 'delivery' ? 'Home Delivery (Kashipur)' : 'Bakery Pickup'}\nEstimated Total: ₹${partyEstimate}`;

  function handlePresetSwitch(key: BusinessPresetKey) {
    setPresetKey(key);
    setCustName(PRESETS[key].sampleCustomer);
    setDueAmount(PRESETS[key].sampleAmount);
    setUpiId(PRESETS[key].upiId);
    setCustomChatLog(null);
    setCopiedUpi(false);
  }

  function handleSendCustomBotQuery(e: React.FormEvent) {
    e.preventDefault();
    const q = customQuery.trim();
    if (!q) return;
    const lower = q.toLowerCase();
    let reply = language === 'hi' ? preset.replies.catalogue.hi : preset.replies.catalogue.en;
    if (lower.includes('book') || lower.includes('slot') || lower.includes('order') || lower.includes('ऑर्डर')) {
      reply = language === 'hi' ? preset.replies.book.hi : preset.replies.book.en;
    } else if (lower.includes('pay') || lower.includes('upi') || lower.includes('fee') || lower.includes('फीस')) {
      reply = language === 'hi' ? preset.replies.payment.hi : preset.replies.payment.en;
    } else if (lower.includes('time') || lower.includes('open') || lower.includes('समय')) {
      reply = language === 'hi' ? preset.replies.timings.hi : preset.replies.timings.en;
    }
    setCustomChatLog({ q, a: reply });
    setCustomQuery('');
  }

  const upiMessageText =
    language === 'hi'
      ? `नमस्ते ${custName} जी!\n${preset.businessNameHi} की ओर से विनम्र रिमाइंडर है कि आपका बकाया ₹${dueAmount || '0'} लंबित है।\n\nकृपया GPay / PhonePe / Paytm से नीचे दिए UPI ID पर पेमेंट करें:\nUPI ID: ${upiId}\n\nपेमेंट के बाद स्क्रीनशॉट भेज दें। धन्यवाद!`
      : `Namaste ${custName} ji!\nPolite reminder from ${preset.businessName}: your pending balance of ₹${dueAmount || '0'} is due.\n\nPlease pay conveniently via GPay / PhonePe / Paytm to:\nUPI ID: ${upiId}\n\nKindly share a screenshot once paid. Thank you!`;

  async function handleCopyUpi() {
    try {
      await navigator.clipboard.writeText(upiMessageText);
      setCopiedUpi(true);
    } catch {
      setCopiedUpi(false);
    }
  }

  function cycleLeadStage(leadId: string) {
    setLeads((prev) =>
      prev.map((item) => {
        if (item.id !== leadId) return item;
        const nextStage: LeadRow['stage'] =
          item.stage === 'new' ? 'booked' : item.stage === 'booked' ? 'paid' : 'new';
        return { ...item, stage: nextStage };
      })
    );
  }

  const totalPipelineValue = leads.reduce((sum, l) => sum + l.value, 0);

  return (
    <section
      id="automation"
      className="scroll-mt-20 border-b border-neutral-200 bg-white py-14 sm:py-20 dark:border-neutral-800 dark:bg-[#070A12]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              {language === 'hi'
                ? 'व्यापार WhatsApp ऑटोमेशन व CRM सूट'
                : 'Business Automation & WhatsApp CRM Suite'}
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              {language === 'hi'
                ? 'ऑटो-रिप्लाई बॉट, UPI पेमेंट रिमाइंडर और लीड पाइपलाइन लाइव चलाकर देखें'
                : 'Test automated WhatsApp replies, UPI reminders & lead pipelines live'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              {language === 'hi'
                ? 'भारतीय दुकानदारों, रेस्टोरेंट, कोचिंग और क्लिनिक का रोज़ाना 2+ घंटे का समय बचाने वाला ऑटोमेशन सिस्टम।'
                : 'Built to save 14+ hours every week for Indian shops, restaurants, coaching academies, and clinics.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={AUTOMATION_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 whitespace-nowrap dark:border-neutral-700 dark:bg-[#111726] dark:text-white dark:hover:bg-neutral-800"
            >
              <span>
                {language === 'hi' ? 'ऑटोमेशन वेब पोर्टल खोलें' : 'Open Automation Portal'}
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() =>
                onBookAutomation(
                  language === 'hi'
                    ? 'WhatsApp ऑटोमेशन बॉट व UPI रिमाइंडर'
                    : 'WhatsApp Automation Bot & UPI Reminders'
                )
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
            >
              <span>
                {language === 'hi' ? 'ऑटोमेशन सेटअप बुक करें' : 'Deploy For My Business'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive Automation Workbench */}
        <Tilt3D maxTilt={2} className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-[#F8F9FC] shadow-[0_14px_38px_rgba(15,23,42,0.06)] dark:border-neutral-800 dark:bg-[#0D1322] dark:shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
            {/* Workbench Top Bar: Tool Tabs + Industry Preset Switcher */}
            <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 bg-white p-4 sm:p-5 lg:flex-row lg:items-center dark:border-neutral-800 dark:bg-[#111726]">
              <div
                role="tablist"
                aria-label={language === 'hi' ? 'ऑटोमेशन टूल्स' : 'Automation tools'}
                className="flex flex-wrap items-center gap-1.5 rounded-xl bg-neutral-100 p-1 dark:bg-neutral-900"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'bot'}
                  onClick={() => setActiveTab('bot')}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeTab === 'bot'
                      ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                      : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  <Bot className="h-4 w-4" aria-hidden="true" />
                  <span>{language === 'hi' ? 'WhatsApp ऑटो-रिप्लाई बॉट' : 'Auto-Reply Bot'}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'upi'}
                  onClick={() => setActiveTab('upi')}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeTab === 'upi'
                      ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                      : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  <BellRing className="h-4 w-4" aria-hidden="true" />
                  <span>{language === 'hi' ? 'UPI पेमेंट रिमाइंडर' : 'UPI Reminders'}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'pipeline'}
                  onClick={() => setActiveTab('pipeline')}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeTab === 'pipeline'
                      ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                      : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{language === 'hi' ? 'लीड व बुकिंग CRM' : 'Lead CRM Queue'}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'partypilot'}
                  onClick={() => setActiveTab('partypilot')}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeTab === 'partypilot'
                      ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                      : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  <Cake className="h-4 w-4" aria-hidden="true" />
                  <span>{language === 'hi' ? 'पार्टीपायलट बेकरी' : 'PartyPilot Bakery'}</span>
                </button>
              </div>

              {/* Indian Business Category Preset Switch */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(Object.keys(PRESETS) as BusinessPresetKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handlePresetSwitch(key)}
                    className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      presetKey === key
                        ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#2563EB] dark:bg-[#2563EB]'
                        : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300'
                    }`}
                  >
                    {language === 'hi' ? PRESETS[key].labelHi : PRESETS[key].labelEn}
                  </button>
                ))}
              </div>
            </div>

            {/* Workbench Content Area */}
            <div className="p-5 sm:p-7">
              {activeTab === 'bot' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-5">
                    <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                      {language === 'hi' ? preset.businessNameHi : preset.businessName}
                    </div>
                    <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {language === 'hi' ? preset.welcomeHi : preset.welcomeEn}
                    </p>

                    <div className="grid grid-cols-2 gap-2.5">
                      {(
                        [
                          { id: 'catalogue', en: '1. Catalogue & Rates', hi: '1. कैटलॉग व रेट' },
                          { id: 'book', en: '2. Book / Order', hi: '2. ऑर्डर / बुकिंग' },
                          { id: 'payment', en: '3. UPI Payment', hi: '3. UPI पेमेंट' },
                          { id: 'timings', en: '4. Store Timings', hi: '4. समय व पता' },
                        ] as const
                      ).map((btn) => (
                        <button
                          key={btn.id}
                          type="button"
                          onClick={() => {
                            setActiveReplyKey(btn.id);
                            setCustomChatLog(null);
                          }}
                          className={`min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                            activeReplyKey === btn.id && !customChatLog
                              ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8] dark:border-[#3B82F6] dark:bg-blue-950/50 dark:text-[#60A5FA]'
                              : 'border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-[#111726] dark:text-neutral-200'
                          }`}
                        >
                          {language === 'hi' ? btn.hi : btn.en}
                        </button>
                      ))}
                    </div>

                    <form onSubmit={handleSendCustomBotQuery} className="flex gap-2 pt-2">
                      <input
                        type="text"
                        value={customQuery}
                        onChange={(e) => setCustomQuery(e.target.value)}
                        placeholder={
                          language === 'hi'
                            ? 'या कुछ पूछें (जैसे: UPI, Book, Time)...'
                            : 'Or type a query (e.g. UPI, Book, Timings)...'
                        }
                        className="min-h-[44px] flex-1 rounded-xl border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                      />
                      <button
                        type="submit"
                        aria-label={language === 'hi' ? 'संदेश टेस्ट करें' : 'Test message'}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#1D4ED8] px-4 text-white hover:bg-[#1E40AF] dark:bg-[#2563EB]"
                      >
                        <Send className="h-4 w-4" />
                      </button>
                    </form>
                  </div>

                  {/* Simulated WhatsApp Output Card */}
                  <div className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 lg:col-span-7 dark:border-neutral-800 dark:bg-[#111726]">
                    <div>
                      <div className="flex items-center justify-between border-b border-neutral-100 pb-3 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                        <span className="font-semibold text-neutral-900 dark:text-white">
                          {language === 'hi'
                            ? 'ऑटोमेटेड WhatsApp चैट प्रीव्यू'
                            : 'Automated WhatsApp Thread'}
                        </span>
                        <span>24×7 Instant Reply</span>
                      </div>

                      <div className="mt-4 space-y-3">
                        <div className="ml-auto max-w-[82%] rounded-xl rounded-tr-sm bg-[#1D4ED8] px-4 py-2.5 text-xs font-medium text-white dark:bg-[#2563EB]">
                          {customChatLog
                            ? customChatLog.q
                            : activeReplyKey === 'catalogue'
                              ? language === 'hi'
                                ? 'आज की रेट लिस्ट व कैटलॉग भेजें'
                                : 'Send today rate list & catalogue'
                              : activeReplyKey === 'book'
                                ? language === 'hi'
                                  ? 'मुझे ऑर्डर / स्लॉट बुक करना है'
                                  : 'I want to book an order / slot'
                                : activeReplyKey === 'payment'
                                  ? language === 'hi'
                                    ? 'पेमेंट के लिए UPI ID भेजें'
                                    : 'Share UPI ID for payment'
                                  : language === 'hi'
                                    ? 'दुकान खुलने का समय और पता क्या है?'
                                    : 'What are your store timings & address?'}
                        </div>

                        <div className="max-w-[88%] rounded-xl rounded-tl-sm border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm leading-relaxed text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200">
                          {customChatLog
                            ? customChatLog.a
                            : language === 'hi'
                              ? preset.replies[activeReplyKey].hi
                              : preset.replies[activeReplyKey].en}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4 dark:border-neutral-800">
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">
                        {language === 'hi'
                          ? 'यह बॉट आपके WhatsApp Business नंबर पर सेट किया जाएगा'
                          : 'Configured directly on your official WhatsApp Business number'}
                      </span>
                      <a
                        href={buildWhatsAppUrl(
                          language === 'hi'
                            ? `नमस्ते Shivay Growth Studio! मुझे ${preset.businessNameHi} जैसा WhatsApp ऑटो-रिप्लाई बॉट लगवाना है।`
                            : `Namaste Shivay Growth Studio! I want a WhatsApp auto-reply bot like ${preset.businessName}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
                      >
                        <span>
                          {language === 'hi' ? 'असली WhatsApp पर टेस्ट करें' : 'Test on Real WhatsApp'}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'upi' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-5">
                    <div>
                      <label
                        htmlFor="upi-cust-name"
                        className="block text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                      >
                        {language === 'hi' ? 'ग्राहक का नाम' : 'Customer Name'}
                      </label>
                      <input
                        id="upi-cust-name"
                        type="text"
                        value={custName}
                        onChange={(e) => setCustName(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="upi-amount"
                          className="block text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                        >
                          {language === 'hi' ? 'बकाया राशि (₹)' : 'Due Amount (₹)'}
                        </label>
                        <input
                          id="upi-amount"
                          type="number"
                          value={dueAmount}
                          onChange={(e) => setDueAmount(e.target.value)}
                          className="font-tabular mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="upi-id"
                          className="block text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                        >
                          {language === 'hi' ? 'आपकी UPI ID' : 'Business UPI ID'}
                        </label>
                        <input
                          id="upi-id"
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 lg:col-span-7 dark:border-neutral-800 dark:bg-[#111726]">
                    <div>
                      <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                        {language === 'hi'
                          ? 'तैयार UPI पेमेंट रिमाइंडर मैसेज'
                          : 'Generated WhatsApp UPI Reminder'}
                      </div>
                      <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-neutral-200 bg-neutral-50 p-4 font-sans text-xs leading-relaxed text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
                        {upiMessageText}
                      </pre>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(upiMessageText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB]"
                      >
                        <span>
                          {language === 'hi' ? 'WhatsApp पर भेजें' : 'Send Reminder on WhatsApp'}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-neutral-300 bg-neutral-50 px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                      >
                        {copiedUpi ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {copiedUpi
                            ? language === 'hi'
                              ? 'कॉपी हो गया'
                              : 'Copied'
                            : language === 'hi'
                              ? 'मैसेज कॉपी करें'
                              : 'Copy Message'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'pipeline' && (
                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-neutral-600 dark:text-neutral-400">
                      {language === 'hi'
                        ? 'स्टेटस बदलने के लिए किसी भी ग्राहक के स्टेटस बटन पर टैप करें'
                        : 'Tap any customer status button to advance their pipeline stage'}
                    </div>
                    <div className="font-tabular text-sm font-bold text-neutral-950 dark:text-white">
                      {language === 'hi' ? 'कुल सक्रिय पाइपलाइन: ' : 'Active Pipeline Value: '}
                      ₹{totalPipelineValue.toLocaleString('en-IN')}
                    </div>
                  </div>

                  <div className="divide-y divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-[#111726]">
                    {leads.map((lead) => {
                      const stageLabel =
                        lead.stage === 'new'
                          ? language === 'hi'
                            ? 'नई पूछताछ'
                            : 'New Lead'
                          : lead.stage === 'booked'
                            ? language === 'hi'
                              ? 'बुकिंग कन्फर्म'
                              : 'Slot Booked'
                            : language === 'hi'
                              ? 'UPI पेमेंट पूर्ण'
                              : 'UPI Paid';

                      const stageClass =
                        lead.stage === 'paid'
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : lead.stage === 'booked'
                            ? 'border-blue-200 bg-blue-50 text-[#1D4ED8] dark:border-blue-800/60 dark:bg-blue-950/40 dark:text-blue-300'
                            : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300';

                      return (
                        <div
                          key={lead.id}
                          className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                        >
                          <div>
                            <div className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
                              {language === 'hi' ? lead.customerHi : lead.customer}
                            </div>
                            <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                              {language === 'hi' ? lead.needHi : lead.need} ·{' '}
                              {language === 'hi' ? lead.cityHi : lead.city}
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-4 sm:justify-end">
                            <span className="font-tabular text-sm font-semibold text-neutral-950 dark:text-white">
                              ₹{lead.value.toLocaleString('en-IN')}
                            </span>

                            <button
                              type="button"
                              onClick={() => cycleLeadStage(lead.id)}
                              className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${stageClass}`}
                            >
                              {stageLabel}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'partypilot' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-6">
                    <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                      {language === 'hi'
                        ? 'पार्टीपायलट · देवीदास कन्फ़ेक्शनरी एंड बेकर्स (काशीपुर)'
                        : 'PartyPilot · Devidass Confectionery & Bakers (Kashipur)'}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cake-flavor"
                          className="block text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                        >
                          {language === 'hi' ? 'केक फ़्लेवर चुनें' : 'Cake Flavour'}
                        </label>
                        <select
                          id="cake-flavor"
                          value={cakeFlavor}
                          onChange={(e) => setCakeFlavor(e.target.value)}
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm text-neutral-950 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                        >
                          <option value="Belgian Chocolate">Belgian Chocolate</option>
                          <option value="Pineapple Cream">Pineapple Cream</option>
                          <option value="Butterscotch Crunch">Butterscotch Crunch</option>
                          <option value="Red Velvet">Red Velvet</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="cake-weight"
                          className="block text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                        >
                          {language === 'hi' ? 'वज़न (Weight)' : 'Weight'}
                        </label>
                        <select
                          id="cake-weight"
                          value={cakeWeight}
                          onChange={(e) =>
                            setCakeWeight(e.target.value as '0.5' | '1' | '1.5' | '2')
                          }
                          className="font-tabular mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm text-neutral-950 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                        >
                          <option value="0.5">0.5 Kg (₹350)</option>
                          <option value="1">1.0 Kg (₹650)</option>
                          <option value="1.5">1.5 Kg (₹950)</option>
                          <option value="2">2.0 Kg (₹1,250)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="cake-msg"
                        className="block text-xs font-semibold text-neutral-800 dark:text-neutral-200"
                      >
                        {language === 'hi' ? 'केक पर लिखने का संदेश' : 'Message on Cake'}
                      </label>
                      <input
                        id="cake-msg"
                        type="text"
                        value={cakeMessage}
                        onChange={(e) => setCakeMessage(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-300 bg-white px-3.5 text-sm text-neutral-950 focus:border-[#1D4ED8] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setIncludeBouquet((prev) => !prev)}
                        aria-pressed={includeBouquet}
                        className={`min-h-[42px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          includeBouquet
                            ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8] dark:border-[#3B82F6] dark:bg-blue-950/50 dark:text-[#60A5FA]'
                            : 'border-neutral-200 bg-white text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300'
                        }`}
                      >
                        {language === 'hi'
                          ? includeBouquet
                            ? '✓ फ़्लावर बुके व गुब्बारे शामिल (+₹350)'
                            : '+ फ़्लावर बुके व पार्टी किट जोड़ें (+₹350)'
                          : includeBouquet
                            ? '✓ Bouquet & Party Kit Added (+₹350)'
                            : '+ Add Bouquet & Party Kit (+₹350)'}
                      </button>

                      <div className="inline-flex rounded-xl bg-neutral-200/70 p-1 dark:bg-neutral-800">
                        <button
                          type="button"
                          onClick={() => setFulfillment('delivery')}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                            fulfillment === 'delivery'
                              ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-950 dark:text-white'
                              : 'text-neutral-600 dark:text-neutral-400'
                          }`}
                        >
                          {language === 'hi' ? 'डिलीवरी' : 'Delivery'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setFulfillment('pickup')}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                            fulfillment === 'pickup'
                              ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-950 dark:text-white'
                              : 'text-neutral-600 dark:text-neutral-400'
                          }`}
                        >
                          {language === 'hi' ? 'पिकअप' : 'Pickup'}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 lg:col-span-6 dark:border-neutral-800 dark:bg-[#111726]">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                          {language === 'hi'
                            ? 'ऑटोमेटेड बेकरी ऑर्डर टिकट'
                            : 'Automated Bakery Order Ticket'}
                        </span>
                        <span className="font-tabular text-lg font-bold text-neutral-950 dark:text-white">
                          ₹{partyEstimate.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-neutral-200 bg-neutral-50 p-4 font-sans text-xs leading-relaxed text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
                        {partyOrderSummary}
                      </pre>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(partyOrderSummary)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB]"
                      >
                        <span>
                          {language === 'hi'
                            ? 'बेकरी WhatsApp पर टेस्ट ऑर्डर भेजें'
                            : 'Send Test Order to WhatsApp'}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}
