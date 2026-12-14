export type Language = 'en' | 'hi';
export type ThemeMode = 'light' | 'dark';
export type DemoCategory = 'food' | 'fashion' | 'education' | 'automation' | 'healthcare';

export const WHATSAPP_NUMBER = '919259638078';
export const WHATSAPP_BUSINESS = '919259638078';
export const WHATSAPP_PERSONAL = '917302451931';
export const STUDIO_PHONE_DISPLAY = '+91 92596 38078';
export const STUDIO_PHONE_ALT = '+91 73024 51931';
export const STUDIO_EMAIL = 'shivaygrowthstudio@gmail.com';
export const STUDIO_ADDRESS_LINE1 = 'Shivay Growth Studio';
export const STUDIO_ADDRESS_LINE2 = 'C/o Yash Cloth House, Front of Vaishali Colony';
export const STUDIO_ADDRESS_LINE3 = 'Sugar Factory Road, Kashipur, Uttarakhand 244713';
export const STUDIO_LOCATION =
  'C/o Yash Cloth House, Front of Vaishali Colony, Sugar Factory Road, Kashipur, Uttarakhand 244713';
export const STUDIO_LOCATION_HI =
  'द्वारा: यश क्लॉथ हाउस, वैशाली कॉलोनी के सामने, शुगर फ़ैक्टरी रोड, काशीपुर, उत्तराखंड 244713';
export const STUDIO_HOURS = 'Mon – Sat, 9:00 AM – 8:00 PM';
export const STUDIO_HOURS_HI = 'सोमवार – शनिवार, सुबह 9:00 – रात 8:00 बजे';
export const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Yash%20Cloth%20House%20Sugar%20Factory%20Road%20Kashipur%20Uttarakhand%20244713&t=&z=16&ie=UTF8&iwloc=&output=embed';
export const GOOGLE_MAPS_SEARCH_URL =
  'https://www.google.com/maps/search/?api=1&query=Yash+Cloth+House+Sugar+Factory+Road+Kashipur+Uttarakhand+244713';

export const STUDIO_YOUTUBE = 'https://youtube.com/@shivaygrowthstudio';
export const STUDIO_YOUTUBE_HANDLE = '@shivaygrowthstudio';
export const STUDIO_INSTAGRAM = 'https://instagram.com/shivaygrowthstudio';
export const STUDIO_INSTAGRAM_HANDLE = '@shivaygrowthstudio';

export const STUDIO_IMAGES = {
  heroStudio: './src/assets/images/about_team_kashipur_1797234727915.jpg',
  food: './src/assets/images/sector_food_dining_1797234727955.jpg',
  fashion: './src/assets/images/sector_fashion_boutique_1797234727961.jpg',
  education: './src/assets/images/sector_education_campus_1797234727849.jpg',
};

export function buildWhatsAppUrl(message: string, phone: string = WHATSAPP_NUMBER): string {
  const cleaned = phone.replace(/[^\d]/g, '');
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}

export interface Studio3DPillar {
  id: 'reels' | 'seo' | 'web' | 'whatsapp' | 'ads';
  index: string;
  labelEn: string;
  labelHi: string;
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
  metricEn: string;
  metricHi: string;
  deliverablesEn: string[];
  deliverablesHi: string[];
  accentHex: number;
  position: [number, number, number];
}

export const STUDIO_3D_PILLARS: Studio3DPillar[] = [
  {
    id: 'web',
    index: '01',
    labelEn: 'Web Storefront',
    labelHi: 'वेबसाइट पोर्टल',
    titleEn: 'High-Converting Websites & Catalogues',
    titleHi: 'हाई-कन्वर्ज़न बिज़नेस वेबसाइट व कैटलॉग',
    descEn:
      'Bilingual Hindi/English websites engineered for fast 4G loading in Indian tier-2/3 cities with zero-commission direct ordering.',
    descHi:
      'काशीपुर और भारतीय लोकल मार्केट के लिए तेज़ 4G स्पीड वाली द्विभाषी वेबसाइट, जहाँ से ग्राहक बिना किसी कमीशन के सीधा ऑर्डर करें।',
    metricEn: '0% Commission · <1s Mobile Load',
    metricHi: '0% कमीशन · तेज़ मोबाइल स्पीड',
    deliverablesEn: ['Mobile Web App UI', 'Digital Menu & Catalogue', 'Direct Enquiry Flow'],
    deliverablesHi: ['मोबाइल ऐप जैसा डिज़ाइन', 'डिजिटल मेन्यू व कैटलॉग', 'सीधा ऑर्डर और बुकिंग'],
    accentHex: 0x2563eb,
    position: [0, 0, 0],
  },
  {
    id: 'reels',
    index: '02',
    labelEn: 'Reels & Social',
    labelHi: 'रील्स व सोशल मीडिया',
    titleEn: 'Instagram Reels & Brand Storytelling',
    titleHi: 'इंस्टाग्राम रील्स और सोशल मीडिया ब्रांडिंग',
    descEn:
      'Consistent local-language reels, festival campaigns (Diwali, Wedding Season, Holi), and daily product showcases that drive walk-ins.',
    descHi:
      'त्योहारों (दिवाली, शादी सीज़न, होली) और लोकल भाषा में आकर्षक रील्स व पोस्ट जो आपकी दुकान पर ग्राहकों की भीड़ बढ़ाएं।',
    metricEn: '3x Local Reach in Udham Singh Nagar',
    metricHi: 'उधम सिंह नगर में 3 गुना लोकल रीच',
    deliverablesEn: ['Hindi + English Scripts', 'Festival Ad Creatives', 'Monthly Content Grid'],
    deliverablesHi: ['हिंदी + अंग्रेज़ी स्क्रिप्ट', 'फ़ेस्टिवल क्रिएटिव्स', 'मंथली कंटेंट कैलेंडर'],
    accentHex: 0xd97706,
    position: [-2.8, 0, 1.3],
  },
  {
    id: 'seo',
    index: '03',
    labelEn: 'Google Maps SEO',
    labelHi: 'Google Maps SEO',
    titleEn: 'Google Business Profile & Top Map Ranking',
    titleHi: 'Google Maps रैंकिंग और लोकल सर्च टॉप पोज़िशन',
    descEn:
      'Rank in the top 3 results when local customers search "best restaurant near me", "saree showroom Kashipur", or "coaching classes".',
    descHi:
      'जब ग्राहक Google पर आपके शहर में "बेस्ट शोरूम", "रेस्टोरेंट" या "क्लिनिक" खोजें, तो आपका बिज़नेस सबसे ऊपर दिखे।',
    metricEn: '+180% Direct Map Calls in 90 Days',
    metricHi: '90 दिनों में +180% Google कॉल्स',
    deliverablesEn: ['Keyword Optimization', 'Photo & Offer Updates', 'Review Growth System'],
    deliverablesHi: ['लोकल कीवर्ड सेटअप', 'ऑफ़र व फ़ोटो अपडेट्स', 'गूगल रिव्यू सिस्टम'],
    accentHex: 0x059669,
    position: [2.8, 0, 1.3],
  },
  {
    id: 'whatsapp',
    index: '04',
    labelEn: 'WhatsApp Bot',
    labelHi: 'WhatsApp ऑटोमेशन',
    titleEn: '24×7 WhatsApp Catalogue & Payment Reminders',
    titleHi: '24×7 WhatsApp कैटलॉग बॉट व UPI रिमाइंडर',
    descEn:
      'Instant auto-replies with price lists, automated tiffin/coaching fee UPI reminders, and neat customer order summaries.',
    descHi:
      'ग्राहकों के मैसेज पर तुरंत रेट लिस्ट भेजना, कोचिंग/टिफ़िन फ़ीस के UPI रिमाइंडर और साफ़ ऑर्डर बिल ऑटोमेशन।',
    metricEn: '14+ Hours Saved Every Week',
    metricHi: 'हर हफ्ते 14+ घंटे समय की बचत',
    deliverablesEn: ['Instant Catalogue Reply', 'UPI Fee Reminders', 'Lead Tagging CRM'],
    deliverablesHi: ['तुरंत रेट-लिस्ट जवाब', 'UPI पेमेंट रिमाइंडर', 'कस्टमर लीड CRM'],
    accentHex: 0x16a34a,
    position: [-2.2, 0, -2.1],
  },
  {
    id: 'ads',
    index: '05',
    labelEn: 'Meta & Google Ads',
    labelHi: 'Meta व Google विज्ञापन',
    titleEn: 'Performance Ads & Daily Lead Tracking',
    titleHi: 'टारगेटेड Meta व Google विज्ञापन और लीड ट्रैकिंग',
    descEn:
      'Hyper-local 5 km – 25 km radius targeting around Kashipur, Rudrapur, Ramnagar, and Haldwani with transparent cost-per-lead reporting.',
    descHi:
      'काशीपुर, रुद्रपुर, रामनगर, जसपुर और हल्द्वानी के 5–25 किमी दायरे में सटीक विज्ञापन — हर रुपये का स्पष्ट हिसाब।',
    metricEn: 'Transparent Cost-Per-Lead Reports',
    metricHi: 'प्रति लीड लागत की पारदर्शी रिपोर्ट',
    deliverablesEn: ['5–25 km Radius Ads', 'Click-to-WhatsApp Ads', 'Bi-Weekly ROI Audit'],
    deliverablesHi: ['लोकल एरिया टारगेटिंग', 'डायरेक्ट WhatsApp Ads', 'हर 15 दिन में रिपोर्ट'],
    accentHex: 0x4f46e5,
    position: [2.2, 0, -2.1],
  },
];

export interface DemoItem {
  id: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  priceLabel: string;
  numericPrice?: number;
}

export interface BusinessDemo {
  id: number;
  category: DemoCategory;
  categoryLabel: string;
  categoryLabelHi: string;
  name: string;
  nameHi: string;
  location: string;
  locationHi: string;
  tagline: string;
  taglineHi: string;
  desc: string;
  descHi: string;
  outcome: string;
  outcomeHi: string;
  imageSrc?: string;
  whatsappGreeting: string;
  whatsappGreetingHi: string;
  whatsappQuickReplies: { en: string; hi: string }[];
  items: DemoItem[];
}

export const CATEGORY_FILTERS: { id: 'all' | DemoCategory; en: string; hi: string }[] = [
  { id: 'all', en: 'All Industries', hi: 'सभी इंडस्ट्रीज' },
  { id: 'food', en: 'Food & Grocery', hi: 'फ़ूड व किराना' },
  { id: 'fashion', en: 'Fashion & Saree', hi: 'फ़ैशन व साड़ी' },
  { id: 'education', en: 'Coaching & IAS', hi: 'कोचिंग व शिक्षा' },
  { id: 'automation', en: 'WhatsApp CRM', hi: 'WhatsApp CRM' },
  { id: 'healthcare', en: 'Clinics', hi: 'क्लिनिक व स्वास्थ्य' },
];

export const BUSINESS_DEMOS: BusinessDemo[] = [
  {
    id: 1,
    category: 'food',
    categoryLabel: 'Food · Tiffin · Grocery',
    categoryLabelHi: 'फ़ूड · टिफ़िन · ग्रोसरी',
    name: 'Weekend Kitchen',
    nameHi: 'वीकेंड किचन (Weekend Kitchen)',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: 'Commission-free direct restaurant ordering and weekend family combo portal.',
    taglineHi: 'बिना किसी ऐप कमीशन के सीधा WhatsApp फ़ूड और टिफ़िन ऑर्डर पोर्टल।',
    desc: 'Structured digital menu with delivery or pickup toggle, live order cart, and instant WhatsApp bill dispatch to your kitchen desk.',
    descHi: 'डिलीवरी या पिकअप विकल्प, लाइव कार्ट और किचन डेस्क पर सीधे WhatsApp बिल भेजने वाला डिजिटल मेन्यू।',
    outcome: '0% Aggregator Commission',
    outcomeHi: '0% कमीशन सीधे ऑर्डर',
    imageSrc: STUDIO_IMAGES.food,
    whatsappGreeting:
      'Namaste! Welcome to Weekend Kitchen Kashipur. Select any dish or tiffin combo below to send your order directly to our kitchen.',
    whatsappGreetingHi:
      'नमस्ते! Weekend Kitchen काशीपुर में आपका स्वागत है। आज का मेन्यू या टिफ़िन प्लान चुनकर सीधे ऑर्डर भेजें।',
    whatsappQuickReplies: [
      { en: 'Home Veg Thali ₹160', hi: 'घर वाली वेज थाली ₹160' },
      { en: 'Family Combo ₹499', hi: 'वीकेंड फैमिली कॉम्बो ₹499' },
      { en: 'Monthly Tiffin Enquiry', hi: 'मंथली टिफ़िन जानकारी' },
    ],
    items: [
      {
        id: 'wk-1',
        title: 'Home-Style Veg Thali',
        titleHi: 'घर वाली वेज थाली',
        subtitle: 'Dal, seasonal sabzi, 4 rotis, rice & raita',
        subtitleHi: 'दाल, सब्ज़ी, 4 रोटी, चावल और रायता',
        priceLabel: '₹160',
        numericPrice: 160,
      },
      {
        id: 'wk-2',
        title: 'Weekend Family Feast (Serves 4)',
        titleHi: 'वीकेंड फैमिली कॉम्बो (4 लोगों के लिए)',
        subtitle: 'Paneer special, dal makhani, naan platter & gulab jamun',
        subtitleHi: 'पनीर स्पेशल, दाल मखनी, नान और गुलाब जामुन',
        priceLabel: '₹499',
        numericPrice: 499,
      },
      {
        id: 'wk-3',
        title: 'Monthly Tiffin Subscription',
        titleHi: 'मंथली टिफ़िन प्लान (26 दिन)',
        subtitle: 'Scheduled lunch & dinner delivery with skip-meal option',
        subtitleHi: 'लंच और डिनर की नियमित होम डिलीवरी',
        priceLabel: '₹2,400',
        numericPrice: 2400,
      },
    ],
  },
  {
    id: 2,
    category: 'food',
    categoryLabel: 'Heritage Dining',
    categoryLabelHi: 'हेरिटेज रेस्टोरेंट',
    name: 'Shivay Since 1964',
    nameHi: 'शिवाय सिंस 1964 (Shivay Heritage)',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: 'Bilingual heritage dining showcase with royal menu & family table reservations.',
    taglineHi: '1964 से स्वाद की विरासत — द्विभाषी मेन्यू और सीधी फैमिली टेबल बुकिंग।',
    desc: 'Designed for established family restaurants to highlight multi-decade legacy, banquet bookings, and Google Maps footfall.',
    descHi: 'पारंपरिक रेस्टोरेंट की विरासत, फैमिली डाइनिंग और बैंक्वेट टेबल बुकिंग के लिए डिज़ाइन किया गया सिस्टम।',
    outcome: '+140% Table Enquiries in 90 Days',
    outcomeHi: '90 दिनों में +140% टेबल बुकिंग',
    imageSrc: STUDIO_IMAGES.food,
    whatsappGreeting:
      'Welcome to Shivay Since 1964. Would you like to reserve a family dining table or request our banquet menu?',
    whatsappGreetingHi:
      'शिवाय सिंस 1964 में आपका स्वागत है! क्या आप फैमिली टेबल बुक करना चाहते हैं या बैंक्वेट मेन्यू देखना चाहते हैं?',
    whatsappQuickReplies: [
      { en: 'Reserve Table for 4', hi: '4 लोगों की टेबल बुक करें' },
      { en: 'Banquet Package', hi: 'पार्टी व बैंक्वेट पैकेज' },
      { en: 'View Royal Thali Menu', hi: 'रॉयल थाली मेन्यू देखें' },
    ],
    items: [
      {
        id: 'sh-1',
        title: '1964 Heritage Royal Thali',
        titleHi: '1964 रॉयल हेरिटेज थाली',
        subtitle: 'Signature North Indian platter prepared with heirloom spices',
        subtitleHi: 'पारंपरिक मसालों से बनी स्पेशल नॉर्थ इंडियन थाली',
        priceLabel: '₹320',
        numericPrice: 320,
      },
      {
        id: 'sh-2',
        title: 'Family Table Reservation (4–8 Guests)',
        titleHi: 'फैमिली टेबल बुकिंग (4–8 मेहमान)',
        subtitle: 'Priority seating confirmation via WhatsApp',
        subtitleHi: 'WhatsApp पर तुरंत सीट कन्फर्मेशन',
        priceLabel: '₹0 (मुफ़्त बुकिंग)',
      },
      {
        id: 'sh-3',
        title: 'Celebration Banquet Menu',
        titleHi: 'जन्मदिन व फैमिली पार्टी पैकेज',
        subtitle: 'Custom per-plate packages for birthdays & anniversaries',
        subtitleHi: 'बर्थडे व फैमिली समारोह के लिए कस्टम मेन्यू',
        priceLabel: '₹450 / प्लेट',
        numericPrice: 450,
      },
    ],
  },
  {
    id: 3,
    category: 'food',
    categoryLabel: 'Grocery & Fresh Produce',
    categoryLabelHi: 'किराना व ताज़ी सब्ज़ी',
    name: 'Prakash Mart & Veggie Hub',
    nameHi: 'प्रकाश मार्ट व वेजी हब',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: 'Daily grocery combos and weight-based fresh produce ordering for neighbourhood stores.',
    taglineHi: 'मोहल्ले के किराना और सब्ज़ी स्टोर के लिए वज़न-आधारित ऑनलाइन ऑर्डरिंग बास्केट।',
    desc: 'Customers pick exact pack sizes, add monthly ration combos, and submit formatted item lists directly to your store WhatsApp.',
    descHi: 'ग्राहक 250g/500g/1kg पैक और मासिक राशन कॉम्बो चुनकर सीधे दुकान के WhatsApp पर ऑर्डर भेज सकते हैं।',
    outcome: '3x Faster Repeat Neighbourhood Orders',
    outcomeHi: '3 गुना तेज़ रिपीट कस्टमर ऑर्डर',
    imageSrc: STUDIO_IMAGES.food,
    whatsappGreeting:
      'Namaste from Prakash Mart! Pick your monthly ration pack or fresh daily stock for same-day local delivery.',
    whatsappGreetingHi:
      'प्रकाश मार्ट में नमस्ते! आज ही डिलीवरी के लिए अपना मासिक राशन कॉम्बो या ताज़ा सब्ज़ी पैक चुनें।',
    whatsappQuickReplies: [
      { en: 'Basic Monthly Combo ₹799', hi: 'बेसिक मंथली कॉम्बो ₹799' },
      { en: 'Family Grocery Pack ₹1,399', hi: 'फैमिली ग्रोसरी पैक ₹1,399' },
      { en: 'Morning Veggie List', hi: 'सुबह की ताज़ा सब्ज़ी लिस्ट' },
    ],
    items: [
      {
        id: 'pm-1',
        title: 'Basic Monthly Ration Combo',
        titleHi: 'बेसिक मंथली राशन कॉम्बो',
        subtitle: 'Atta 5 kg, Basmati Rice 5 kg, Arhar Dal 1 kg, Mustard Oil 1 L',
        subtitleHi: 'आटा 5 kg, बासमती चावल 5 kg, अरहर दाल 1 kg, सरसों तेल 1 L',
        priceLabel: '₹799',
        numericPrice: 799,
      },
      {
        id: 'pm-2',
        title: 'Family Monthly Saver Pack',
        titleHi: 'फैमिली सेविंग ग्रोसरी पैक',
        subtitle: 'Atta 10 kg, Rice 5 kg, Dal 2 kg, Oil 2 L & Indian Spices',
        subtitleHi: 'आटा 10 kg, चावल 5 kg, दाल 2 kg, तेल 2 L व मसाले',
        priceLabel: '₹1,399',
        numericPrice: 1399,
      },
      {
        id: 'pm-3',
        title: 'Fresh Morning Produce Box',
        titleHi: 'ताज़ा सब्ज़ी व फल बॉक्स',
        subtitle: 'Potato, Tomato, Onion, Seasonal Greens & Apples (4 kg total)',
        subtitleHi: 'आलू, टमाटर, प्याज़, हरी सब्ज़ी व सेब (4 kg पैक)',
        priceLabel: '₹280',
        numericPrice: 280,
      },
    ],
  },
  {
    id: 4,
    category: 'fashion',
    categoryLabel: 'Saree Emporium',
    categoryLabelHi: 'साड़ी शोरूम',
    name: 'Rajendra Saree Emporium',
    nameHi: 'राजेंद्र साड़ी एम्पोरियम',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: 'Festive & bridal saree lookbook with fabric filters and showroom visit booking.',
    taglineHi: 'त्योहार व शादी की साड़ियों का डिजिटल कलेक्शन, फ़ैब्रिक फ़िल्टर और शोरूम बुकिंग।',
    desc: 'Showcases Banarasi silk, organza, and bridal lehengas with clear price bands so families shortlist pieces before visiting the showroom.',
    descHi: 'बनारसी सिल्क और ब्राइडल कलेक्शन को घर बैठे देखने और शोरूम विज़िट बुक करने की सुविधा।',
    outcome: '+65% High-Intent Showroom Visits',
    outcomeHi: 'शोरूम विज़िट में +65% बढ़त',
    imageSrc: STUDIO_IMAGES.fashion,
    whatsappGreeting:
      'Namaste! Welcome to Rajendra Saree Emporium. Share the collection code you liked or book a family bridal trial.',
    whatsappGreetingHi:
      'नमस्ते! राजेंद्र साड़ी एम्पोरियम में आपका स्वागत है। पसंद की गई साड़ी चुनें या परिवार के साथ शोरूम विज़िट बुक करें।',
    whatsappQuickReplies: [
      { en: 'Banarasi Bridal Silk', hi: 'बनारसी ब्राइडल सिल्क' },
      { en: 'Festive Organza Range', hi: 'फ़ेस्टिव ऑर्गेंज़ा रेंज' },
      { en: 'Book Showroom Visit', hi: 'शोरूम विज़िट बुक करें' },
    ],
    items: [
      {
        id: 'rs-1',
        title: 'Banarasi Katan Silk Bridal Saree',
        titleHi: 'बनारसी कतान सिल्क ब्राइडल साड़ी',
        subtitle: 'Handwoven zari border · Crimson & Antique Gold',
        subtitleHi: 'हैंडवोवन ज़री बॉर्डर · क्रिमसन और गोल्ड',
        priceLabel: '₹8,500',
        numericPrice: 8500,
      },
      {
        id: 'rs-2',
        title: 'Pastel Floral Organza Edition',
        titleHi: 'पेस्टल फ्लोरल ऑर्गेंज़ा साड़ी',
        subtitle: 'Lightweight festive drape with unstitched designer blouse',
        subtitleHi: 'लाइटवेट फ़ेस्टिव ड्रेप व डिज़ाइनर ब्लाउज़ पीस',
        priceLabel: '₹3,200',
        numericPrice: 3200,
      },
      {
        id: 'rs-3',
        title: 'Private Bridal Styling Slot',
        titleHi: 'प्राइवेट ब्राइडल शॉपिंग अपॉइंटमेंट',
        subtitle: 'Dedicated showroom stylist for wedding trousseau shopping',
        subtitleHi: 'शादी की शॉपिंग के लिए समर्पित शोरूम स्टाइलिस्ट',
        priceLabel: 'अपॉइंटमेंट',
      },
    ],
  },
  {
    id: 5,
    category: 'fashion',
    categoryLabel: 'Designer Boutique',
    categoryLabelHi: 'डिज़ाइनर बुटीक',
    name: 'Aanchal Designer Boutique',
    nameHi: 'आंचल डिज़ाइनर बुटीक',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: 'Custom stitching specifications, bridal lookbook & 1-on-1 fitting appointments.',
    taglineHi: 'कस्टम स्टिचिंग, ब्राइडल लुकबुक और 1-ऑन-1 बुटीक फिटिंग अपॉइंटमेंट सिस्टम।',
    desc: 'Eliminates back-and-forth phone tag with structured measurement notes, fabric consultation booking, and Instagram reel links.',
    descHi: 'मेज़रमेंट नोट्स, फ़ैब्रिक कंसल्टेशन और इंस्टाग्राम रील्स को सीधे बुकिंग से जोड़ने वाला पोर्टल।',
    outcome: '100% Structured Fitting Calendar',
    outcomeHi: 'ऑटोमेटेड फिटिंग अपॉइंटमेंट कैलेंडर',
    imageSrc: STUDIO_IMAGES.fashion,
    whatsappGreeting:
      'Hello from Aanchal Designer Boutique! Select a bridal customization service or reserve a 1-on-1 measurement slot.',
    whatsappGreetingHi:
      'आंचल डिज़ाइनर बुटीक में आपका स्वागत है! ब्राइडल लहंगा या स्टिचिंग के लिए अपना फिटिंग स्लॉट बुक करें।',
    whatsappQuickReplies: [
      { en: 'Custom Bridal Lehenga', hi: 'कस्टम ब्राइडल लहंगा' },
      { en: 'Blouse & Suit Tailoring', hi: 'ब्लाउज़ व सूट स्टिचिंग' },
      { en: 'Book Fitting Slot', hi: 'फिटिंग स्लॉट बुक करें' },
    ],
    items: [
      {
        id: 'ab-1',
        title: 'Custom Hand-Embroidered Lehenga',
        titleHi: 'कस्टम हैंड-एम्ब्रॉयडर्ड लहंगा',
        subtitle: 'Made-to-measure zardozi & gota patti craftsmanship',
        subtitleHi: 'माप के अनुसार ज़रदोज़ी और गोटा पत्ती डिज़ाइन',
        priceLabel: '₹14,500 से शुरू',
        numericPrice: 14500,
      },
      {
        id: 'ab-2',
        title: 'Designer Blouse & Anarkali Tailoring',
        titleHi: 'डिज़ाइनर ब्लाउज़ व अनारकली स्टिचिंग',
        subtitle: '7-day turnaround with trial fitting included',
        subtitleHi: '7 दिन में डिलीवरी व ट्रायल फिटिंग शामिल',
        priceLabel: '₹1,400',
        numericPrice: 1400,
      },
    ],
  },
  {
    id: 6,
    category: 'education',
    categoryLabel: 'Coaching & Admissions',
    categoryLabelHi: 'कोचिंग व एडमिशन',
    name: 'Diksha Classes & Nalanda IAS',
    nameHi: 'दीक्षा क्लासेस व नालंदा IAS',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: 'Batch schedules, syllabus explorer & automated demo class admissions.',
    taglineHi: 'बैच टाइमिंग, सिलेबस एक्सप्लोरर और ऑटोमेटेड डेमो क्लास एडमिशन पोर्टल।',
    desc: 'Turns Meta ad clicks and local Google searches into qualified student demo bookings with parent WhatsApp confirmations.',
    descHi: 'सोशल मीडिया और Google सर्च से आने वाले छात्रों की सीधे डेमो क्लास और एडमिशन बुकिंग।',
    outcome: '2.8x Student Demo Registrations',
    outcomeHi: 'डेमो क्लास रजिस्ट्रेशन में 2.8 गुना बढ़त',
    imageSrc: STUDIO_IMAGES.education,
    whatsappGreeting:
      'Namaste from Diksha Classes & Nalanda IAS! Choose your target batch below to receive fees and a free demo pass.',
    whatsappGreetingHi:
      'दीक्षा क्लासेस व नालंदा IAS में नमस्ते! फ़ीस स्ट्रक्चर और मुफ़्त डेमो क्लास के लिए अपना बैच चुनें।',
    whatsappQuickReplies: [
      { en: 'Class 10 & 12 Foundation', hi: 'कक्षा 10 व 12 फाउंडेशन' },
      { en: 'UPSC / UKPSC Batch', hi: 'UPSC / UKPSC बैच' },
      { en: 'Book Free Demo Class', hi: 'मुफ़्त डेमो क्लास बुक करें' },
    ],
    items: [
      {
        id: 'dc-1',
        title: 'Class 9–12 Board Foundation',
        titleHi: 'कक्षा 9–12 बोर्ड फाउंडेशन बैच',
        subtitle: 'Mathematics, Science & weekly test series · Morning/Evening',
        subtitleHi: 'गणित, विज्ञान और साप्ताहिक टेस्ट सीरीज़',
        priceLabel: '₹1,500 / माह',
        numericPrice: 1500,
      },
      {
        id: 'dc-2',
        title: 'UPSC & UKPSC Integrated Batch',
        titleHi: 'UPSC व UKPSC इंटीग्रेटेड बैच',
        subtitle: 'Prelims + Mains coverage with answer-writing mentorship',
        subtitleHi: 'प्रीलिम्स + मेन्स और उत्तर लेखन मार्गदर्शन',
        priceLabel: '₹4,500 / माह',
        numericPrice: 4500,
      },
      {
        id: 'dc-3',
        title: '3-Day Free Trial Counselling',
        titleHi: '3-दिन की मुफ़्त डेमो क्लास',
        subtitle: 'Includes academic assessment & career roadmap session',
        subtitleHi: 'करियर काउंसलिंग और फ्री ट्रायल क्लास',
        priceLabel: 'मुफ़्त डेमो',
      },
    ],
  },
  {
    id: 7,
    category: 'automation',
    categoryLabel: 'WhatsApp Automation & CRM',
    categoryLabelHi: 'WhatsApp ऑटोमेशन व CRM',
    name: 'VyaparWA CRM',
    nameHi: 'व्यापारWA (VyaparWA CRM)',
    location: 'Kashipur & Pan-India',
    locationHi: 'काशीपुर व संपूर्ण भारत',
    tagline: '24/7 WhatsApp auto-replies, UPI payment nudges & digital catalogue for Indian shops.',
    taglineHi: 'भारतीय दुकानों के लिए 24×7 WhatsApp ऑटो-रिप्लाई, UPI पेमेंट रिमाइंडर और डिजिटल कैटलॉग।',
    desc: 'Built for Kirana, clinics, coaching & retail—captures enquiries, sends automated UPI payment links, and tracks customer dues.',
    descHi: 'किराना, क्लिनिक, कोचिंग व रिटेल के लिए — लीड कैप्चर, UPI पेमेंट रिमाइंडर और कस्टमर खाता ट्रैकिंग।',
    outcome: '14+ Hours Saved Every Week',
    outcomeHi: 'हर हफ्ते 14+ घंटे समय की बचत',
    whatsappGreeting:
      'VyaparWA Bot Active: Choose a workflow below to test instant catalogue replies, appointment slots, or UPI payment reminders.',
    whatsappGreetingHi:
      'व्यापारWA बॉट सक्रिय है: नीचे दिए विकल्प चुनकर तुरंत कैटलॉग रिप्लाई, बुकिंग या UPI रिमाइंडर टेस्ट करें।',
    whatsappQuickReplies: [
      { en: 'Send Digital Catalogue', hi: 'डिजिटल कैटलॉग भेजें' },
      { en: 'UPI Payment Reminder', hi: 'UPI पेमेंट रिमाइंडर' },
      { en: 'Book Store Slot', hi: 'स्टोर स्लॉट बुक करें' },
    ],
    items: [
      {
        id: 'vw-1',
        title: 'Automated WhatsApp Catalogue Bot',
        titleHi: 'ऑटोमेटेड WhatsApp कैटलॉग बॉट',
        subtitle: 'Instant replies to pricing & location enquiries 24/7',
        subtitleHi: 'कीमत और लोकेशन की पूछताछ पर 24×7 तुरंत जवाब',
        priceLabel: 'शामिल',
      },
      {
        id: 'vw-2',
        title: 'UPI Renewal & Due Payment Nudges',
        titleHi: 'UPI पेमेंट व रिन्यूअल रिमाइंडर',
        subtitle: 'Scheduled fee & subscription reminders for gyms, tiffins & coaching',
        subtitleHi: 'टिफ़िन, जिम और कोचिंग फीस के लिए ऑटोमेटेड रिमाइंडर',
        priceLabel: 'ऑटोमेटेड',
      },
      {
        id: 'vw-3',
        title: 'Customer CRM & Lead Tagging',
        titleHi: 'कस्टमर CRM व लीड टैगिंग',
        subtitle: 'VIP, Regular & New customer pipeline with follow-up alerts',
        subtitleHi: 'VIP, रेगुलर और नए ग्राहकों का व्यवस्थित डेटाबेस',
        priceLabel: 'लाइव डेमो',
      },
    ],
  },
  {
    id: 8,
    category: 'healthcare',
    categoryLabel: 'Healthcare & Clinics',
    categoryLabelHi: 'हेल्थकेयर व डेंटल क्लिनिक',
    name: 'SmileCare Dental Clinic',
    nameHi: 'स्माइलकेयर डेंटल क्लिनिक',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: 'Doctor credentials, transparent treatment packages & instant slot booking.',
    taglineHi: 'डॉक्टर प्रोफाइल, स्पष्ट ट्रीटमेंट पैकेज और सीधी WhatsApp अपॉइंटमेंट बुकिंग।',
    desc: 'Builds patient confidence with clean clinic hygiene highlights, clear procedure explanations, and zero-friction appointment confirmation.',
    descHi: 'मरीजों के भरोसे के लिए डॉक्टर की योग्यता, ट्रीटमेंट जानकारी और आसान अपॉइंटमेंट स्लॉट बुकिंग।',
    outcome: '3.2x Direct Appointment Calls',
    outcomeHi: 'क्लिनिक अपॉइंटमेंट में 3.2 गुना बढ़त',
    whatsappGreeting:
      'Welcome to SmileCare Dental Clinic. Select a treatment or morning/evening slot to confirm your visit.',
    whatsappGreetingHi:
      'स्माइलकेयर डेंटल क्लिनिक में आपका स्वागत है! अपॉइंटमेंट कन्फर्म करने के लिए ट्रीटमेंट या समय स्लॉट चुनें।',
    whatsappQuickReplies: [
      { en: 'Dental Scaling & Checkup', hi: 'डेंटल स्केलिंग व जांच' },
      { en: 'Braces Consultation', hi: 'ब्रेसेस कंसल्टेशन' },
      { en: 'Book Morning Slot', hi: 'सुबह का स्लॉट बुक करें' },
    ],
    items: [
      {
        id: 'sc-1',
        title: 'Complete Dental Checkup & Scaling',
        titleHi: 'कम्प्लीट डेंटल चेकअप व क्लीनिंग',
        subtitle: 'Ultrasonic cleaning, digital X-ray review & care plan',
        subtitleHi: 'अल्ट्रासोनिक क्लीनिंग और डॉक्टर परामर्श',
        priceLabel: '₹600',
        numericPrice: 600,
      },
      {
        id: 'sc-2',
        title: 'Aligners & Braces Consultation',
        titleHi: 'अलाइनर्स व ब्रेसेस कंसल्टेशन',
        subtitle: 'Orthodontic smile assessment with flexible EMI options',
        subtitleHi: 'दांतों के एलाइनमेंट की जांच व आसान किश्तें',
        priceLabel: '₹300',
        numericPrice: 300,
      },
    ],
  },
  {
    id: 9,
    category: 'automation',
    categoryLabel: 'Bakery Automation & Party Orders',
    categoryLabelHi: 'बेकरी ऑटोमेशन व पार्टी ऑर्डर',
    name: 'PartyPilot · Devidass Bakers',
    nameHi: 'पार्टीपायलट · देवीदास बेकर्स',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: 'Custom cake builder, bouquet add-ons, delivery slot scheduling & kitchen order pilot.',
    taglineHi: 'कस्टम केक बिल्डर, बुके, पार्टी डेकोरेशन और डिलीवरी/पिकअप ऑटोमेशन सिस्टम।',
    desc: 'Designed for Indian bakeries & confectioneries—captures cake weight, flavour, message on cake, advance payment & pickup slots cleanly.',
    descHi: 'भारतीय बेकरी और कन्फ़ेक्शनरी के लिए — केक फ़्लेवर, वज़न, नाम, बुके, एडवांस पेमेंट और पिकअप टाइम का पूरा ऑटोमेशन।',
    outcome: '100% Error-Free Custom Cake Orders',
    outcomeHi: '100% सटीक कस्टम केक व पार्टी ऑर्डर',
    whatsappGreeting:
      'Namaste from Devidass Confectionery & Bakers, Kashipur! Customize your birthday cake, flower bouquet, or party pack below.',
    whatsappGreetingHi:
      'देवीदास कन्फ़ेक्शनरी एंड बेकर्स, काशीपुर में स्वागत है! अपना कस्टम केक, बुके या पार्टी पैक चुनें।',
    whatsappQuickReplies: [
      { en: 'Custom Chocolate Cake (1.5 Kg)', hi: 'कस्टम चॉकलेट केक (1.5 Kg)' },
      { en: 'Rose Bouquet + Cake Combo', hi: 'गुलाब बुके + केक कॉम्बो' },
      { en: 'Birthday Decoration Kit', hi: 'बर्थडे डेकोरेशन किट' },
    ],
    items: [
      {
        id: 'pp-1',
        title: 'Custom Belgian Chocolate Cake (1.5 Kg)',
        titleHi: 'कस्टम चॉकलेट ट्रफल केक (1.5 Kg)',
        subtitle: 'Personalized name message, drip art & delivery slot',
        subtitleHi: 'नाम संदेश, टॉपिंग व डिलीवरी टाइम स्लॉट के साथ',
        priceLabel: '₹950',
        numericPrice: 950,
      },
      {
        id: 'pp-2',
        title: 'Fresh Bouquet & Party Decoration Pack',
        titleHi: 'ताज़ा फ़्लावर बुके व पार्टी डेकोरेशन किट',
        subtitle: 'Balloons, candles, birthday banner & ribbon wrapping',
        subtitleHi: 'गुब्बारे, कैंडल्स, बैनर और बुके पैकिंग',
        priceLabel: '₹450',
        numericPrice: 450,
      },
      {
        id: 'pp-3',
        title: 'Same-Day Express Bakery Pickup',
        titleHi: 'सेम-डे एक्सप्रेस बेकरी पिकअप स्लॉट',
        subtitle: 'Automated kitchen status & WhatsApp ready alert',
        subtitleHi: 'ऑर्डर तैयार होने पर तुरंत WhatsApp अलर्ट',
        priceLabel: '₹0 (पिकअप)',
      },
    ],
  },
];

export interface CapabilityItem {
  number: string;
  title: string;
  titleHi: string;
  summary: string;
  summaryHi: string;
  deliverables: string[];
  deliverablesHi: string[];
  spanTwo?: boolean;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01.',
    title: 'Custom Business Websites & Ordering Portals',
    titleHi: 'कस्टम बिज़नेस वेबसाइट व डायरेक्ट ऑर्डरिंग पोर्टल',
    summary:
      'Fast, mobile-first bilingual websites built around direct customer actions—food orders, table reservations, saree catalogues, or coaching admissions without third-party commissions.',
    summaryHi:
      'तेज़, मोबाइल-फ़र्स्ट द्विभाषी वेबसाइट्स जो सीधे ग्राहक से ऑर्डर, टेबल बुकिंग या एडमिशन इन्क्वायरी लाती हैं—बिना किसी थर्ड-पार्टी कमीशन के।',
    deliverables: ['HI/EN Bilingual Pages', 'Direct Cart to WhatsApp', 'Sub-Second 4G Load'],
    deliverablesHi: ['हिंदी + अंग्रेज़ी सपोर्ट', 'सीधा WhatsApp चेकआउट', 'फ़ास्ट 4G मोबाइल स्पीड'],
    spanTwo: true,
  },
  {
    number: '02.',
    title: 'WhatsApp Automation & CRM',
    titleHi: 'WhatsApp ऑटोमेशन और CRM',
    summary:
      'Automated greeting menus, catalogue links, appointment confirmations, and scheduled UPI payment reminders so no local lead goes cold.',
    summaryHi:
      'ऑटोमेटेड कैटलॉग रिप्लाई, अपॉइंटमेंट कन्फर्मेशन और UPI पेमेंट रिमाइंडर ताकि कोई भी ग्राहक बिना जवाब के न छूटे।',
    deliverables: ['24×7 Auto-Reply Menus', 'Order & Lead Queue'],
    deliverablesHi: ['24×7 ऑटो-रिप्लाई मेन्यू', 'ऑर्डर व लीड ट्रैकिंग'],
  },
  {
    number: '03.',
    title: 'Google Maps & Local SEO',
    titleHi: 'Google Maps और लोकल SEO',
    summary:
      'Rank at the top when Kashipur, Rudrapur, and Haldwani customers search for your business category on Google Search and Maps.',
    summaryHi:
      'जब काशीपुर, रुद्रपुर और हल्द्वानी के ग्राहक Google पर आपकी सर्विस खोजें, तो आपका बिज़नेस सबसे ऊपर दिखे।',
    deliverables: ['GBP Verification & Keywords', 'Review & Call Tracking'],
    deliverablesHi: ['Google प्रोफाइल ऑप्टिमाइज़ेशन', 'रिव्यू व कॉल रिपोर्ट'],
  },
  {
    number: '04.',
    title: 'Meta Ads & Reels Production',
    titleHi: 'Meta Ads और रील्स प्रोडक्शन',
    summary:
      'Targeted Instagram and Facebook campaigns paired with Hindi/English creatives engineered for real shop walk-ins and WhatsApp enquiries.',
    summaryHi:
      'सही लोकेशन टारगेटिंग के साथ Instagram व Facebook विज्ञापन जो असली कस्टमर और दुकान पर विज़िट बढ़ाते हैं।',
    deliverables: ['5–25 km Radius Ads', 'Hindi + English Ad Copy'],
    deliverablesHi: ['लोकल रेडियस टारगेटिंग', 'आकर्षक रील्स व क्रिएटिव्स'],
  },
  {
    number: '05.',
    title: 'Admission, Clinic & Appointment Funnels',
    titleHi: 'एडमिशन, क्लिनिक और अपॉइंटमेंट फ़नल',
    summary:
      'Dedicated conversion landing pages for coaching institutes, dental clinics, and bridal boutiques that pre-qualify leads and sync slots directly with your staff.',
    summaryHi:
      'कोचिंग संस्थानों, क्लिनिक और बुटीक के लिए समर्पित लैंडिंग पेज जो सीधे कन्फ़र्म्ड अपॉइंटमेंट और डेमो क्लास बुक करते हैं।',
    deliverables: ['Validated Intake Forms', 'Instant WhatsApp Handoff', 'Monthly ROI Reporting'],
    deliverablesHi: ['वेरिफ़ाइड लीड फ़ॉर्म', 'तुरंत WhatsApp हैंडऑफ़', 'मासिक ग्रोथ रिपोर्ट'],
    spanTwo: true,
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Local Market Audit',
    titleHi: 'लोकल मार्केट ऑडिट',
    desc: 'We review your current Google listing, Instagram presence, and local competitors across Kashipur before proposing a plan.',
    descHi: 'हम आपके मौजूदा Google प्रोफाइल, सोशल मीडिया और लोकल प्रतिस्पर्धियों का विश्लेषण करके सही रणनीति बनाते हैं।',
  },
  {
    number: '02',
    title: 'System & Content Build',
    titleHi: 'सिस्टम और कंटेंट निर्माण',
    desc: 'We design your bilingual website, configure WhatsApp catalogue flows, and prepare Hindi + English creatives.',
    descHi: 'हम आपकी द्विभाषी वेबसाइट, WhatsApp ऑर्डर फ्लो और हिंदी + अंग्रेज़ी क्रिएटिव्स तैयार करते हैं।',
  },
  {
    number: '03',
    title: 'Campaigns & Automation Launch',
    titleHi: 'कैंपेन व ऑटोमेशन लॉन्च',
    desc: 'We publish your Google Maps updates, launch targeted Meta/Google ads, and test every enquiry button end-to-end.',
    descHi: 'Google Maps अपडेट, टारगेटेड विज्ञापन और WhatsApp बॉट को लाइव करके हर इन्क्वायरी लिंक की जांच की जाती है।',
  },
  {
    number: '04',
    title: 'Monthly Growth Reporting',
    titleHi: 'मासिक ग्रोथ और रिपोर्टिंग',
    desc: 'Every month you receive clear numbers on phone calls, WhatsApp leads, and ad spend—never vanity metrics.',
    descHi: 'हर महीने आपको कॉल्स, WhatsApp लीड्स और विज्ञापन परिणामों की पारदर्शी रिपोर्ट मिलती है।',
  },
];

export interface CaseStudyMetric {
  id: string;
  sector: string;
  sectorHi: string;
  client: string;
  clientHi: string;
  metric: string;
  metricHi: string;
  timeframe: string;
  timeframeHi: string;
  detail: string;
  detailHi: string;
}

export const CASE_STUDIES: CaseStudyMetric[] = [
  {
    id: 'cs-1',
    sector: 'Hospitality · Heritage Dining',
    sectorHi: 'हॉस्पिटैलिटी · हेरिटेज डाइनिंग',
    client: 'Shivay Since 1964',
    clientHi: 'शिवाय सिंस 1964',
    metric: '+140% Direct Table Enquiries',
    metricHi: '+140% डायरेक्ट टेबल बुकिंग',
    timeframe: 'In 90 days',
    timeframeHi: '90 दिनों में',
    detail:
      'Replaced aggregator dependency with a bilingual menu site and direct WhatsApp table booking.',
    detailHi:
      'द्विभाषी मेन्यू वेबसाइट और सीधी WhatsApp बुकिंग से थर्ड-पार्टी कमीशन बंद हुआ और सीधे ऑर्डर बढ़े।',
  },
  {
    id: 'cs-2',
    sector: 'Education · Coaching',
    sectorHi: 'शिक्षा · कोचिंग संस्थान',
    client: 'Diksha Classes, Kashipur',
    clientHi: 'दीक्षा क्लासेस, काशीपुर',
    metric: '2.8x Student Demo Bookings',
    metricHi: '2.8 गुना डेमो क्लास बुकिंग',
    timeframe: 'Admission Cycle',
    timeframeHi: 'एडमिशन सीज़न में',
    detail:
      'Combined hyper-local Instagram reels with an instant Class 6–12 batch finder and WhatsApp counselling form.',
    detailHi:
      'लोकल रील्स और त्वरित बैच इन्क्वायरी फ़ॉर्म से डेमो क्लास रजिस्ट्रेशन में 2.8 गुना वृद्धि हुई।',
  },
  {
    id: 'cs-3',
    sector: 'Food & Daily Subscriptions',
    sectorHi: 'फ़ूड व दैनिक टिफ़िन सेवा',
    client: 'Weekend Kitchen & Tiffin',
    clientHi: 'वीकेंड किचन व टिफ़िन',
    metric: '14 hrs/week Admin Saved',
    metricHi: '14+ घंटे प्रति सप्ताह बचत',
    timeframe: 'First 60 days',
    timeframeHi: 'पहले 60 दिनों में',
    detail:
      'Automated daily menu broadcasts, tiffin pause tracking, and structured WhatsApp bill summaries.',
    detailHi:
      'दैनिक मेन्यू ब्रॉडकास्ट और ऑटोमेटेड WhatsApp बिल से हर हफ्ते 14+ घंटे का समय बचा।',
  },
];

export interface ClientReview {
  id: string;
  quote: string;
  quoteHi: string;
  name: string;
  nameHi: string;
  role: string;
  roleHi: string;
  organization: string;
  organizationHi: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    quote:
      'Before working with Shivay Growth Studio, most of our dine-in customers came only from word of mouth. After launching our bilingual menu site and Google Maps profile, direct table enquiries grew noticeably within three months.',
    quoteHi:
      'पहले हमारे ज़्यादातर ग्राहक केवल जान-पहचान से आते थे। वेबसाइट और Google Maps प्रोफाइल बनने के बाद तीन महीने में सीधी टेबल बुकिंग और ऑनलाइन पूछताछ काफ़ी बढ़ गई।',
    name: 'Rajesh Sharma',
    nameHi: 'राजेश शर्मा',
    role: 'Managing Partner',
    roleHi: 'मैनेजिंग पार्टनर',
    organization: 'Shivay Heritage Dining, Kashipur',
    organizationHi: 'शिवाय हेरिटेज डाइनिंग, काशीपुर',
  },
  {
    id: 'rev-2',
    quote:
      'Our staff used to spend evenings answering repetitive batch timing and fee questions on calls. The new admission page sends complete student details straight to our WhatsApp desk.',
    quoteHi:
      'पहले शाम को बैच टाइमिंग और फ़ीस बताने में बहुत समय जाता था। नए एडमिशन पोर्टल से छात्र की पूरी जानकारी सीधे WhatsApp पर आ जाती है।',
    name: 'Ankita Joshi',
    nameHi: 'अंकिता जोशी',
    role: 'Academic Coordinator',
    roleHi: 'एकेडमिक कोऑर्डिनेटर',
    organization: 'Diksha Classes, Kashipur',
    organizationHi: 'दीक्षा क्लासेस, काशीपुर',
  },
  {
    id: 'rev-3',
    quote:
      'Clean creatives in both Hindi and English made our festive saree campaigns feel local yet premium. Families now shortlist designs online before walking into the showroom.',
    quoteHi:
      'हिंदी और अंग्रेज़ी दोनों में साफ़ क्रिएटिव्स की वजह से त्योहार के सीज़न में परिवार पहले ऑनलाइन साड़ियाँ पसंद करके शोरूम आते हैं।',
    name: 'Vivek Agarwal',
    nameHi: 'विवेक अग्रवाल',
    role: 'Proprietor',
    roleHi: 'संचालक',
    organization: 'Rajendra Saree Emporium, Kashipur',
    organizationHi: 'राजेंद्र साड़ी एम्पोरियम, काशीपुर',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  nameHi: string;
  price: string;
  priceHi: string;
  period: string;
  periodHi: string;
  ctaEn: string;
  ctaHi: string;
  recommended?: boolean;
  summary: string;
  summaryHi: string;
  features: string[];
  featuresHi: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter Presence',
    nameHi: 'स्टार्टर प्रेज़ेंस',
    price: 'Custom Quote',
    priceHi: 'कस्टम कोट',
    period: '/ month',
    periodHi: '/ माह',
    ctaEn: 'Request Custom Quote',
    ctaHi: 'कस्टम कोट मांगें',
    summary: 'Essential Google Maps visibility and social presence for newly launched local businesses.',
    summaryHi: 'नए स्थानीय बिज़नेस के लिए Google Maps विज़िबिलिटी और नियमित सोशल मीडिया शुरुआत।',
    features: [
      'Google Business Profile setup & weekly updates',
      '8 bilingual social creatives & reels covers',
      'Click-to-WhatsApp enquiry link setup',
      'Monthly calls & profile views summary',
    ],
    featuresHi: [
      'Google Business Profile सेटअप और साप्ताहिक अपडेट्स',
      '8 द्विभाषी सोशल मीडिया पोस्ट व रील कवर',
      'डायरेक्ट WhatsApp इन्क्वायरी लिंक सेटअप',
      'मासिक कॉल्स और व्यूज़ रिपोर्ट',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Engine',
    nameHi: 'ग्रोथ इंजन',
    price: 'Custom Quote',
    priceHi: 'कस्टम कोट',
    period: '/ month',
    periodHi: '/ माह',
    ctaEn: 'Get Custom Proposal',
    ctaHi: 'कस्टम प्रपोज़ल पाएं',
    recommended: true,
    summary: 'Our complete lead-generation package combining a custom landing page, ads, and WhatsApp flow.',
    summaryHi: 'कस्टम वेबसाइट, टारगेटेड विज्ञापन और WhatsApp लीड फ़्लो वाला सबसे लोकप्रिय पैकेज।',
    features: [
      'Custom bilingual website or digital storefront',
      'Meta & Google local radius ad management',
      '15 social creatives + 4 edited reels per month',
      'Structured WhatsApp catalogue & enquiry bot',
      'Bi-weekly performance review & optimization',
    ],
    featuresHi: [
      'कस्टम द्विभाषी वेबसाइट या डिजिटल स्टोरफ़्रंट',
      'Meta और Google लोकल विज्ञापन प्रबंधन',
      '15 क्रिएटिव्स + 4 एडिटेड रील्स हर महीने',
      'WhatsApp कैटलॉग व ऑटो-रिप्लाई सेटअप',
      'हर 15 दिन में परफ़ॉर्मेंस रिव्यू',
    ],
  },
  {
    id: 'studio',
    name: 'Full-Stack Studio',
    nameHi: 'फुल-स्टैक स्टूडियो',
    price: 'Custom Quote',
    priceHi: 'कस्टम कोट',
    period: '/ month',
    periodHi: '/ माह',
    ctaEn: 'Book Custom Consultation',
    ctaHi: 'कस्टम प्लान बुक करें',
    summary: 'Dedicated website engineering, multi-channel ads, and custom CRM/subscription automation.',
    summaryHi: 'बड़े शोरूम, रेस्टोरेंट और संस्थानों के लिए कस्टम वेब पोर्टल, CRM व फुल मार्केटिंग।',
    features: [
      'Multi-page web app with admin & order dashboard',
      'Full Meta + Google Search & Maps ad campaigns',
      '24 creatives + 8 reels with script direction',
      'Automated UPI reminders & CRM lead pipeline',
      'Priority support in Kashipur & online',
    ],
    featuresHi: [
      'एडमिन और ऑर्डर डैशबोर्ड के साथ कस्टम वेब ऐप',
      'फुल Meta + Google Search व Maps कैंपेन',
      '24 क्रिएटिव्स + 8 स्क्रिप्टेड रील्स',
      'ऑटोमेटेड UPI रिमाइंडर व CRM पाइपलाइन',
      'काशीपुर व ऑनलाइन प्रायोरिटी सपोर्ट',
    ],
  },
];

export const INDIAN_SERVICE_OPTIONS = [
  {
    en: 'Complete Growth Engine (Website + Ads + WhatsApp)',
    hi: 'कम्प्लीट ग्रोथ इंजन (वेबसाइट + विज्ञापन + WhatsApp)',
  },
  {
    en: 'Custom Business Website / Ordering Portal',
    hi: 'कस्टम बिज़नेस वेबसाइट / ऑर्डरिंग पोर्टल',
  },
  {
    en: 'WhatsApp Automation Bot & UPI Reminders',
    hi: 'WhatsApp ऑटोमेशन बॉट व UPI रिमाइंडर',
  },
  {
    en: 'Google Maps Ranking & Local SEO',
    hi: 'Google Maps रैंकिंग व लोकल SEO',
  },
  {
    en: 'Instagram Reels & Meta / Google Ads',
    hi: 'इंस्टाग्राम रील्स व Meta / Google विज्ञापन',
  },
];

export const INDIAN_BUSINESS_TYPES = [
  {
    en: 'Restaurant / Dhaba / Tiffin / Bakery',
    hi: 'रेस्टोरेंट / ढाबा / टिफ़िन / बेकरी',
  },
  {
    en: 'Saree Showroom / Boutique / Kirana Store',
    hi: 'साड़ी शोरूम / बुटीक / किराना स्टोर',
  },
  {
    en: 'Coaching Institute / School / Academy',
    hi: 'कोचिंग संस्थान / स्कूल / एकेडमी',
  },
  {
    en: 'Dental Clinic / Hospital / Pharmacy',
    hi: 'डेंटल क्लिनिक / हॉस्पिटल / फ़ार्मेसी',
  },
  {
    en: 'Real Estate / Gym / Local Service',
    hi: 'रियल एस्टेट / जिम / अन्य लोकल सेवा',
  },
];
