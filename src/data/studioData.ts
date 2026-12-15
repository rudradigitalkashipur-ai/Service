export type Language = 'en' | 'hi';
export type ThemeMode = 'light' | 'dark';
export type DemoCategory =
  | 'food'
  | 'fashion'
  | 'education'
  | 'automation'
  | 'healthcare'
  | 'realestate'
  | 'gym'
  | 'salon'
  | 'mobile'
  | 'agencies'
  | 'school';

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
  standaloneUrl?: string;
  vercelUrl?: string;
  items: DemoItem[];
}

export const CATEGORY_FILTERS: { id: 'all' | DemoCategory; en: string; hi: string }[] = [
  { id: 'all', en: 'All Industries', hi: 'सभी इंडस्ट्रीज' },
  { id: 'gym', en: 'Gym & Fitness', hi: 'जिम व फिटनेस (Gym)' },
  { id: 'salon', en: 'Salon & Beauty', hi: 'सैलून व ब्यूटी (Salon)' },
  { id: 'realestate', en: 'Real Estate', hi: 'रियल एस्टेट (Real Estate)' },
  { id: 'school', en: 'School', hi: 'स्कूल (School)' },
  { id: 'education', en: 'Coaching & IAS', hi: 'कोचिंग व शिक्षा' },
  { id: 'mobile', en: 'Mobile Store', hi: 'मोबाइल स्टोर (Mobile)' },
  { id: 'agencies', en: 'Agencies & SaaS', hi: 'एजेंसियाँ व SaaS' },
  { id: 'food', en: 'Food & Grocery', hi: 'फ़ूड व किराना' },
  { id: 'fashion', en: 'Fashion & Saree', hi: 'फ़ैशन व साड़ी' },
  { id: 'healthcare', en: 'Clinics & Medical', hi: 'क्लिनिक व मेडिकल' },
  { id: 'automation', en: 'WhatsApp CRM', hi: 'WhatsApp CRM' },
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
    imageSrc: './assets/aistudio/Screenshot_2026-12-14-16-39-07-267_com.google.android.apps.maps-edit_1c1e46ab.jpg',
    standaloneUrl: './weekend-kitchen.html',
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
    id: 13,
    category: 'food',
    categoryLabel: 'Multi-Restaurant Delivery',
    categoryLabelHi: 'मल्टी-रेस्टोरेंट डिलीवरी',
    name: 'FoodCosta',
    nameHi: 'फ़ूडकोस्टा (FoodCosta)',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: 'Hyper-local 5-restaurant delivery hub with live menu cart and direct rider dispatch.',
    taglineHi: 'काशीपुर के 5 टॉप रेस्टोरेंट से ताज़ा खाना झटपट ऑर्डर करने का 0% कमीशन लोकल प्लैटफ़ॉर्म।',
    desc: 'Multi-outlet food ordering web app uniting North Indian, Pizza, Chinese & Bakery kitchens with instant delivery/pickup checkout.',
    descHi: 'नॉर्थ इंडियन, पिज़्ज़ा, चाइनीज़ और बेकरी आउटलेट्स के लाइव मेन्यू कार्ट व सीधी WhatsApp डिलीवरी डिस्पैच।',
    outcome: '5 Local Kitchens Unified',
    outcomeHi: '5 लोकल किचन एक साथ लाइव',
    imageSrc: './assets/aistudio/Screenshot_2026-12-14-16-39-07-267_com.google.android.apps.maps-edit_1c1e46ab.jpg',
    standaloneUrl: './foodcosta.html',
    whatsappGreeting:
      'Welcome to FoodCosta Kashipur! Pick dishes from Shivay Kitchen, Pizza Palace, or China Town for fast delivery.',
    whatsappGreetingHi:
      'FoodCosta काशीपुर में आपका स्वागत है! अपने पसंदीदा रेस्टोरेंट से गरमा-गरम खाना ऑर्डर करें।',
    whatsappQuickReplies: [
      { en: 'Paneer Butter Masala + Naan', hi: 'पनीर बटर मसाला + नान' },
      { en: 'Farmhouse Pizza Combo', hi: 'फ़ार्महाउस पिज़्ज़ा कॉम्बो' },
      { en: 'Veg Chowmein & Manchurian', hi: 'वेज चाउमीन व मंचूरियन' },
    ],
    items: [
      {
        id: 'fc-1',
        title: 'Shivay Kitchen · Paneer Deluxe Platter',
        titleHi: 'शिवाय किचन · पनीर डीलक्स प्लैटर',
        subtitle: 'Paneer Butter Masala, Dal Makhani & 2 Butter Naan',
        subtitleHi: 'पनीर बटर मसाला, दाल मखनी व 2 बटर नान',
        priceLabel: '₹249',
        numericPrice: 249,
      },
      {
        id: 'fc-2',
        title: 'Pizza Palace · Twin Meal Box',
        titleHi: 'पिज़्ज़ा पैलेस · ट्विन मील बॉक्स',
        subtitle: 'Medium Farmhouse Pizza, Garlic Bread & Cold Beverage',
        subtitleHi: 'मीडियम फ़ार्महाउस पिज़्ज़ा, गार्लिक ब्रेड व ड्रिंक',
        priceLabel: '₹349',
        numericPrice: 349,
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
    imageSrc: './assets/aistudio/Screenshot_2026-12-14-16-39-07-267_com.google.android.apps.maps-edit_1c1e46ab.jpg',
    standaloneUrl: './shivay-since-1964.html',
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
    imageSrc: './assets/aistudio/Screenshot_2026-12-14-16-39-07-267_com.google.android.apps.maps-edit_1c1e46ab.jpg',
    standaloneUrl: './prakash-mart.html',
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
    categoryLabel: 'Saree & Suit Emporium',
    categoryLabelHi: 'साड़ी व सूट एम्पोरियम',
    name: 'Yash Cloth House · Saree & Suit Emporium',
    nameHi: 'यश क्लॉथ हाउस · साड़ी व सूट एम्पोरियम',
    location: 'Sugar Factory Road, Front of Vaishali Colony, Kashipur',
    locationHi: 'शुगर फ़ैक्टरी रोड, वैशाली कॉलोनी के सामने, काशीपुर',
    tagline: 'Festive & bridal saree lookbook, designer suit fabrics & direct WhatsApp ordering.',
    taglineHi: 'त्योहार व शादी की साड़ियों का डिजिटल कलेक्शन, डिज़ाइनर सूट और सीधा WhatsApp ऑर्डर पोर्टल।',
    desc: 'Kashipur’s premier saree showroom featuring Banarasi silk, designer suits, and bridal lehengas with live Vercel catalogue and instant showroom trial booking.',
    descHi: 'काशीपुर का प्रतिष्ठित साड़ी व वस्त्र प्रतिष्ठान — बनारसी सिल्क, डिज़ाइनर सूट और ब्राइडल कलेक्शन की लाइव कैटलॉग और सीधी WhatsApp बुकिंग।',
    outcome: '+65% High-Intent Showroom Visits',
    outcomeHi: 'शोरूम विज़िट में +65% बढ़त',
    imageSrc: './assets/aistudio/Untitled_design_20261214_175520_0000_c27129e9.png',
    vercelUrl: 'https://yashcloth.vercel.app/',
    standaloneUrl: './yash-cloth-house.html',
    whatsappGreeting:
      'Namaste! Welcome to Yash Cloth House Kashipur. Explore our latest bridal sarees, festive suits, or book a showroom styling appointment.',
    whatsappGreetingHi:
      'नमस्ते! यश क्लॉथ हाउस काशीपुर में आपका स्वागत है। नई ब्राइडल साड़ियां, डिज़ाइनर सूट देखें या शोरूम विज़िट बुक करें।',
    whatsappQuickReplies: [
      { en: 'Banarasi Bridal Silk', hi: 'बनारसी ब्राइडल सिल्क' },
      { en: 'Designer Suit Pieces', hi: 'डिज़ाइनर सूट पीसेज' },
      { en: 'Visit Yash Cloth House', hi: 'दुकान विज़िट लोकेशन' },
    ],
    items: [
      {
        id: 'ych-1',
        title: 'Banarasi Katan Silk Bridal Saree',
        titleHi: 'बनारसी कतान सिल्क ब्राइडल साड़ी',
        subtitle: 'Handwoven zari border · Crimson & Antique Gold',
        subtitleHi: 'हैंडवोवन ज़री बॉर्डर · क्रिमसन और गोल्ड',
        priceLabel: '₹8,500',
        numericPrice: 8500,
      },
      {
        id: 'ych-2',
        title: 'Chanderi Embroidered Suit Material',
        titleHi: 'चंदेरी एम्ब्रॉयडर्ड पार्टीवियर सूट',
        subtitle: 'Heavy neck embroidery with pure Banarasi dupatta',
        subtitleHi: 'एंब्रॉयडरी कुर्ता, मैचिंग बॉटम व बनारसी दुपट्टा',
        priceLabel: '₹1,450',
        numericPrice: 1450,
      },
      {
        id: 'ych-3',
        title: 'Showroom Visit & Bridal Trial',
        titleHi: 'शोरूम विज़िट व ब्राइडल ट्रायल स्लॉट',
        subtitle: 'Dedicated stylist trial at Yash Cloth House showroom',
        subtitleHi: 'शादी की शॉपिंग के लिए समर्पित शोरूम स्टाइलिस्ट',
        priceLabel: 'मुफ़्त विज़िट',
      },
    ],
  },
  {
    id: 5,
    category: 'fashion',
    categoryLabel: 'Designer Boutique & Fitting',
    categoryLabelHi: 'डिज़ाइनर बुटीक व स्टिचिंग',
    name: 'Shree Vinayak Boutique & Tailoring',
    nameHi: 'श्री विनायक बुटीक व टेलरिंग',
    location: 'Sugar Factory Road, Kashipur',
    locationHi: 'शुगर फ़ैक्टरी रोड, काशीपुर',
    tagline: 'Custom blouse stitching, bridal lehenga fitting, and doorstep measurement appointments.',
    taglineHi: 'कस्टम ब्लाउज़ स्टिचिंग, ब्राइडल लहंगा फिटिंग और होम मेज़रमेंट अपॉइंटमेंट सुविधा।',
    desc: 'Structured measurement notes, fabric consultation booking, and designer blouse styling with instant WhatsApp fitting confirmations.',
    descHi: 'मेज़रमेंट नोट्स, फ़ैब्रिक कंसल्टेशन और डिज़ाइनर स्टिचिंग को सीधे WhatsApp से जोड़ने वाला बुटीक पोर्टल।',
    outcome: '100% Structured Fitting Calendar',
    outcomeHi: 'ऑटोमेटेड फिटिंग अपॉइंटमेंट कैलेंडर',
    imageSrc: STUDIO_IMAGES.fashion,
    vercelUrl: 'https://shivay-growth-studio-9yya.vercel.app/#/clothing-saas',
    standaloneUrl: './shree-vinayak-boutique.html',
    whatsappGreeting:
      'Hello from Shree Vinayak Boutique! Select a customization service or reserve a measurement slot.',
    whatsappGreetingHi:
      'श्री विनायक बुटीक में आपका स्वागत है! ब्राइडल लहंगा या सूट स्टिचिंग के लिए अपना फिटिंग स्लॉट बुक करें।',
    whatsappQuickReplies: [
      { en: 'Custom Bridal Lehenga', hi: 'कस्टम ब्राइडल लहंगा' },
      { en: 'Blouse & Suit Tailoring', hi: 'ब्लाउज़ व सूट स्टिचिंग' },
      { en: 'Book Fitting Slot', hi: 'फिटिंग स्लॉट बुक करें' },
    ],
    items: [
      {
        id: 'svb-1',
        title: 'Custom Hand-Embroidered Lehenga',
        titleHi: 'कस्टम हैंड-एम्ब्रॉयडर्ड लहंगा',
        subtitle: 'Made-to-measure zardozi & gota patti craftsmanship',
        subtitleHi: 'माप के अनुसार ज़रदोज़ी और गोटा पत्ती डिज़ाइन',
        priceLabel: '₹14,500 से शुरू',
        numericPrice: 14500,
      },
      {
        id: 'svb-2',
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
    standaloneUrl: './diksha-classes.html',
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
    standaloneUrl: './vyaparwa-crm.html',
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
    standaloneUrl: './smilecare-dental.html',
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
    standaloneUrl: './partypilot-bakers.html',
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
  {
    id: 10,
    category: 'food',
    categoryLabel: 'Vegetables & Fresh Fruits',
    categoryLabelHi: 'ताज़ी सब्ज़ियाँ व फल',
    name: 'Kashipur Vegetable Hub',
    nameHi: 'काशीपुर वेजिटेबल हब',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: 'Daily fresh vegetables & fruits with 250g/500g/1kg weight selector and WhatsApp cart.',
    taglineHi: 'ताज़ी सब्ज़ियाँ और फल अब मोबाइल पर — 250g/500g/1kg वज़न विकल्प व सीधा WhatsApp ऑर्डर।',
    desc: '16 daily produce items with morning mandi rates, instant weight options, search & category filters, and direct WhatsApp checkout.',
    descHi: '16 ताज़ी सब्ज़ियाँ व फल, मंडी रेट लिस्ट, वज़न चुनने की सुविधा और तुरंत WhatsApp ऑर्डर कार्ट।',
    outcome: 'Daily Morning Repeat Orders',
    outcomeHi: 'रोज़ाना सुबह के नियमित ऑर्डर',
    imageSrc: STUDIO_IMAGES.food,
    standaloneUrl: './kashipur-vegetable-hub.html',
    whatsappGreeting:
      'Namaste from Kashipur Vegetable Hub! Pick fresh morning mandi stock with 250g/500g/1kg packs for doorstep delivery.',
    whatsappGreetingHi:
      'काशीपुर वेजिटेबल हब में नमस्ते! आज की ताज़ी मंडी सब्ज़ियाँ व फल वज़न के अनुसार चुनकर ऑर्डर करें।',
    whatsappQuickReplies: [
      { en: 'Today Mandi Rate List', hi: 'आज की मंडी रेट लिस्ट' },
      { en: 'Daily Sabzi Combo ₹199', hi: 'डेली सब्ज़ी कॉम्बो ₹199' },
      { en: 'Fresh Fruit Basket', hi: 'ताज़ा फ्रूट बास्केट' },
    ],
    items: [
      {
        id: 'vh-1',
        title: 'Fresh Potato & Onion Combo (2 kg each)',
        titleHi: 'ताज़ा आलू व प्याज़ कॉम्बो (2-2 किलो)',
        subtitle: 'Grade-A morning mandi stock · Free local delivery',
        subtitleHi: 'सुबह की ताज़ी छँटी हुई सब्ज़ी · लोकल डिलीवरी',
        priceLabel: '₹140',
        numericPrice: 140,
      },
      {
        id: 'vh-2',
        title: 'Seasonal Green Sabzi Box (3 kg)',
        titleHi: 'सीज़नल हरी सब्ज़ी बॉक्स (3 किलो)',
        subtitle: 'Tomato, Spinach, Ladyfinger, Bottle Gourd & Lemon',
        subtitleHi: 'टमाटर, पालक, भिंडी, लौकी और नींबू',
        priceLabel: '₹199',
        numericPrice: 199,
      },
      {
        id: 'vh-3',
        title: 'Himachali Fresh Apples (1 kg)',
        titleHi: 'हिमाचली ताज़े सेब (1 किलो)',
        subtitle: 'Hand-picked crispy orchard apples',
        subtitleHi: 'ताज़े और मीठे सेब की सीधी पैकिंग',
        priceLabel: '₹140 / kg',
        numericPrice: 140,
      },
    ],
  },
  {
    id: 11,
    category: 'food',
    categoryLabel: 'Tiffin Subscription Portal',
    categoryLabelHi: 'टिफ़िन मैनेजमेंट पोर्टल',
    name: 'Tiwari Ji Tiffin',
    nameHi: 'तिवारी जी टिफ़िन',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: '7-tab tiffin business management: daily menu broadcast, meal skips & kitchen roti report.',
    taglineHi: 'घर जैसा खाना — स्मार्ट टिफ़िन पोर्टल, दैनिक मेन्यू ब्रॉडकास्ट, रोटी काउंट व पेमेंट ट्रैकर।',
    desc: 'Automates daily WhatsApp menu broadcasts, student/working-professional meal skip logs, kitchen prep CSV counts, and monthly fee reminders.',
    descHi: 'दैनिक मेन्यू WhatsApp पर भेजने, टिफ़िन स्किप लॉग, किचन रोटी/प्लेट गिनती और मंथली पेमेंट ट्रैकिंग का पूरा सिस्टम।',
    outcome: '100% Automated Kitchen & Billing',
    outcomeHi: '100% ऑटोमेटेड किचन व बिलिंग',
    imageSrc: STUDIO_IMAGES.food,
    standaloneUrl: './tiwari-ji-tiffin.html',
    whatsappGreeting:
      'Namaste from Tiwari Ji Tiffin! View today’s home-style thali, pause a meal, or renew your monthly tiffin plan.',
    whatsappGreetingHi:
      'तिवारी जी टिफ़िन में नमस्ते! आज का मेन्यू देखने, मील स्किप करने या मंथली प्लान रिन्यू करने के लिए चुनें।',
    whatsappQuickReplies: [
      { en: 'Today Tiffin Thali ₹80', hi: 'आज की टिफ़िन थाली ₹80' },
      { en: '26-Day Monthly Plan ₹2,100', hi: '26-दिन मंथली प्लान ₹2,100' },
      { en: 'Skip Tonight Meal', hi: 'आज रात का टिफ़िन स्किप करें' },
    ],
    items: [
      {
        id: 'tt-1',
        title: 'Single Home-Style Thali',
        titleHi: 'सिंगल होम-स्टाइल टिफ़िन थाली',
        subtitle: 'Dal, seasonal sabzi, 4 butter rotis, jeera rice & salad',
        subtitleHi: 'दाल, सब्ज़ी, 4 रोटी, जीरा राइस और सलाद',
        priceLabel: '₹80 / थाली',
        numericPrice: 80,
      },
      {
        id: 'tt-2',
        title: 'Monthly Subscription (26 Days)',
        titleHi: 'मासिक टिफ़िन प्लान (26 दिन)',
        subtitle: 'Includes automated WhatsApp skip log & UPI renewal reminder',
        subtitleHi: 'ऑटोमेटेड मील स्किप व UPI रिन्यूअल रिमाइंडर शामिल',
        priceLabel: '₹2,100',
        numericPrice: 2100,
      },
    ],
  },
  {
    id: 12,
    category: 'food',
    categoryLabel: 'Online Grocery Basket',
    categoryLabelHi: 'ऑनलाइन ग्रोसरी बास्केट',
    name: 'XYZ Basket Shopping',
    nameHi: 'XYZ बास्केट शॉपिंग',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: '20 daily essentials across 7 categories with ₹499+ free delivery basket & WhatsApp sync.',
    taglineHi: 'हर ज़रूरत एक ही बास्केट में — 20 डेली प्रोडक्ट्स, ₹499+ फ्री डिलीवरी और WhatsApp चेकआउट।',
    desc: 'Full neighbourhood supermart portal featuring search, price sorting, dairy/staples/bakery categories, and one-tap WhatsApp order confirmation.',
    descHi: 'सर्च, प्राइस सॉर्टिंग, डेयरी/किराना कैटेगरी और ₹499+ पर मुफ़्त होम डिलीवरी के साथ पूरा ऑनलाइन स्टोर।',
    outcome: '₹499+ Higher Average Basket Size',
    outcomeHi: 'ऑर्डर वैल्यू में +40% बढ़त',
    imageSrc: STUDIO_IMAGES.food,
    standaloneUrl: './xyz-basket.html',
    whatsappGreeting:
      'Welcome to XYZ Basket! Orders above ₹499 qualify for FREE home delivery across Kashipur.',
    whatsappGreetingHi:
      'XYZ बास्केट में आपका स्वागत है! ₹499 से ऊपर के हर ऑर्डर पर काशीपुर में मुफ़्त होम डिलीवरी पाएं।',
    whatsappQuickReplies: [
      { en: 'Free Delivery ₹499+ Offer', hi: '₹499+ फ्री डिलीवरी ऑफ़र' },
      { en: 'Morning Milk & Bread', hi: 'सुबह का दूध व ब्रेड' },
      { en: 'Monthly Kirana Essentials', hi: 'मंथली किराना लिस्ट' },
    ],
    items: [
      {
        id: 'xb-1',
        title: 'Basmati Rice & Atta Value Pack',
        titleHi: 'बासमती चावल व आटा वैल्यू पैक',
        subtitle: 'Premium Chakki Atta 5 kg + Aged Basmati 2 kg',
        subtitleHi: 'चक्की आटा 5 kg + बासमती चावल 2 kg',
        priceLabel: '₹420',
        numericPrice: 420,
      },
      {
        id: 'xb-2',
        title: 'Morning Dairy & Breakfast Basket',
        titleHi: 'मॉर्निंग डेयरी व ब्रेकफ़ास्ट बास्केट',
        subtitle: 'Fresh Milk 1L, Paneer 200g, Curd 400g & Brown Bread',
        subtitleHi: 'ताज़ा दूध 1L, पनीर, दही और ब्राउन ब्रेड',
        priceLabel: '₹215',
        numericPrice: 215,
      },
    ],
  },
  {
    id: 14,
    category: 'fashion',
    categoryLabel: 'Fashion & Lifestyle Store',
    categoryLabelHi: 'फ़ैशन व लाइफ़स्टाइल स्टोर',
    name: 'NEW LOOK Fashion',
    nameHi: 'न्यू लुक फ़ैशन (NEW LOOK)',
    location: 'Kashipur & Online',
    locationHi: 'काशीपुर व ऑनलाइन',
    tagline: 'Wear Your Own Story — Women, Men, Ethnic & Accessories with Quick View and Shop The Look.',
    taglineHi: 'विमेन, मेन, एथनिक और एक्सेसरीज़ कलेक्शन — क्विक व्यू, साइज चयन व WhatsApp शॉपिंग बैग।',
    desc: 'Interactive apparel storefront featuring size/color quick view, trending Instagram Shop-The-Look sets, and instant WhatsApp stock hold.',
    descHi: 'साइज और कलर सेलेक्शन, ट्रेंडिंग इंस्टाग्राम लुक और सीधे WhatsApp पर प्रोडक्ट बुकिंग की सुविधा।',
    outcome: 'Instagram-to-Store Conversion',
    outcomeHi: 'इंस्टाग्राम रील्स से सीधे ऑर्डर',
    imageSrc: STUDIO_IMAGES.fashion,
    standaloneUrl: './new-look-fashion.html',
    whatsappGreeting:
      'Welcome to NEW LOOK Fashion! Browse our Trending Co-ords, Ethnic Sets & Men’s Casuals with size hold on WhatsApp.',
    whatsappGreetingHi:
      'NEW LOOK फ़ैशन में स्वागत है! ट्रेंडिंग ड्रेस, एथनिक सूट या को-ऑर्ड सेट का साइज कन्फर्म करें।',
    whatsappQuickReplies: [
      { en: 'Blush Silk Festive Set ₹2,199', hi: 'ब्लश सिल्क फ़ेस्टिव सेट ₹2,199' },
      { en: 'Tailored Co-ord Blazer ₹1,899', hi: 'को-ऑर्ड ब्लेज़र सेट ₹1,899' },
      { en: 'Check Size Availability', hi: 'साइज उपलब्धता चेक करें' },
    ],
    items: [
      {
        id: 'nl-1',
        title: 'Blush Silk Festive Kurta Set',
        titleHi: 'ब्लश सिल्क फ़ेस्टिव कुर्ता सेट',
        subtitle: 'Kurta, Trousers & Organza Dupatta · Sizes S to XXL',
        subtitleHi: 'कुर्ता, पैंट व ऑर्गेंज़ा दुपट्टा · साइज S–XXL',
        priceLabel: '₹2,199',
        numericPrice: 2199,
      },
      {
        id: 'nl-2',
        title: 'Urban Chic Tailored Co-ord Set',
        titleHi: 'अर्बन चिक टेलर्ड को-ऑर्ड सेट',
        subtitle: 'Instagram trending two-piece ensemble',
        subtitleHi: 'इंस्टाग्राम ट्रेंडिंग टू-पीस वेस्टर्न सेट',
        priceLabel: '₹1,899',
        numericPrice: 1899,
      },
    ],
  },
  {
    id: 15,
    category: 'education',
    categoryLabel: 'UPSC & IAS Guidance',
    categoryLabelHi: 'UPSC व IAS कोचिंग',
    name: 'Nalanda IAS',
    nameHi: 'नालंदा IAS एकेडमी',
    location: 'UPSC Guidance Hub',
    locationHi: 'UPSC मार्गदर्शन केंद्र',
    tagline: 'Prelims, Mains & CSAT batches paired with a 24×7 Virtual Counsellor WhatsApp Bot.',
    taglineHi: 'सपनों को दें सही दिशा — UPSC प्रीलिम्स, मेन्स, स्कॉलरशिप व 24×7 वर्चुअल काउंसलर बॉट।',
    desc: 'Designed for civil services coaching institutes to automate scholarship registration, syllabus downloads, and mentor counselling slots.',
    descHi: 'सिविल सेवा संस्थानों के लिए स्कॉलरशिप रजिस्ट्रेशन, सिलेबस डाउनलोड और मेंटर काउंसलिंग बुकिंग पोर्टल।',
    outcome: '24×7 Automated Student Guidance',
    outcomeHi: '24×7 ऑटोमेटेड छात्र काउंसलिंग',
    imageSrc: STUDIO_IMAGES.education,
    standaloneUrl: './nalanda-ias.html',
    whatsappGreeting:
      'Namaskar from Nalanda IAS! Ask about UPSC Prelims, Mains Answer Writing, or Scholarship Test slots.',
    whatsappGreetingHi:
      'नालंदा IAS में नमस्कार! UPSC प्रीलिम्स, मेन्स उत्तर लेखन या स्कॉलरशिप टेस्ट की जानकारी चुनें।',
    whatsappQuickReplies: [
      { en: 'Prelims + CSAT Foundation', hi: 'प्रीलिम्स + CSAT फाउंडेशन' },
      { en: 'Mains Answer Writing Batch', hi: 'मेन्स आंसर राइटिंग बैच' },
      { en: 'Scholarship Demo Pass', hi: 'स्कॉलरशिप डेमो पास' },
    ],
    items: [
      {
        id: 'ni-1',
        title: 'UPSC Integrated GS + CSAT (12 Mo)',
        titleHi: 'UPSC इंटीग्रेटेड GS + CSAT बैच',
        subtitle: 'Daily current affairs, NCERT mastery & test series',
        subtitleHi: 'डेली करंट अफेयर्स, NCERT व टेस्ट सीरीज़',
        priceLabel: 'बैच खुला है',
      },
      {
        id: 'ni-2',
        title: 'Mains Answer Writing Mentorship',
        titleHi: 'मेन्स आंसर राइटिंग मेंटरशिप',
        subtitle: 'GS I–IV + Essay evaluation by senior mentors',
        subtitleHi: 'GS I–IV और निबंध मूल्यांकन',
        priceLabel: 'मेंटर रिव्यू',
      },
    ],
  },
  {
    id: 16,
    category: 'education',
    categoryLabel: 'Career Counselling Hub',
    categoryLabelHi: 'करियर काउंसलिंग हब',
    name: 'Disha Education',
    nameHi: 'दिशा एजुकेशन (Disha Education)',
    location: 'Uttarakhand',
    locationHi: 'उत्तराखंड',
    tagline: '6 guided career tracks across School Boards, Govt Exams, Graduation & Digital Skills.',
    taglineHi: 'सही दिशा, सही करियर — स्कूल, प्रतियोगी परीक्षा व प्रोफेशनल स्किल्स के लिए फ्री काउंसलिंग।',
    desc: 'Bilingual student portal that guides parents and students to the right stream and books 1-on-1 free counselling sessions.',
    descHi: 'छात्रों और अभिभावकों को सही करियर चुनने और 1-ऑन-1 फ्री काउंसलिंग स्लॉट बुक करने वाला द्विभाषी पोर्टल।',
    outcome: '6 Career Tracks · Free Counselling',
    outcomeHi: '6 करियर ट्रैक · फ्री काउंसलिंग',
    imageSrc: STUDIO_IMAGES.education,
    standaloneUrl: './disha-education.html',
    whatsappGreeting:
      'Namaste from Disha Education! Book a free career roadmap call for Class 6–12, Govt Exams, or Skill Courses.',
    whatsappGreetingHi:
      'दिशा एजुकेशन में नमस्ते! स्कूल बोर्ड, सरकारी परीक्षा या स्किल कोर्स के लिए फ्री करियर काउंसलिंग बुक करें।',
    whatsappQuickReplies: [
      { en: 'Free Career Counselling', hi: 'फ्री करियर काउंसलिंग' },
      { en: 'Govt Exam Roadmap', hi: 'सरकारी परीक्षा रोडमैप' },
      { en: 'Book Free Demo Slot', hi: 'फ्री डेमो क्लास बुक करें' },
    ],
    items: [
      {
        id: 'de-1',
        title: '1-on-1 Academic & Career Counselling',
        titleHi: '1-ऑन-1 एकेडमिक व करियर काउंसलिंग',
        subtitle: 'Stream selection & competitive exam roadmap for students',
        subtitleHi: 'विषय चयन और प्रतियोगी परीक्षा मार्गदर्शन',
        priceLabel: 'मुफ़्त सत्र',
      },
      {
        id: 'de-2',
        title: 'SSC, Banking & State Exam Track',
        titleHi: 'SSC, बैंकिंग व राज्य परीक्षा बैच',
        subtitle: 'Quantitative aptitude, reasoning & mock interview prep',
        subtitleHi: 'गणित, रीज़निंग और मॉक टेस्ट अभ्यास',
        priceLabel: '₹1,200 / माह',
        numericPrice: 1200,
      },
    ],
  },
  {
    id: 17,
    category: 'education',
    categoryLabel: 'Coaching & Computer Skills',
    categoryLabelHi: 'कोचिंग व कंप्यूटर स्किल्स',
    name: 'Bhuvika Institute',
    nameHi: 'भुविका इंस्टीट्यूट',
    location: 'Kashipur & Nearby',
    locationHi: 'काशीपुर व आसपास',
    tagline: '6 job-ready & board courses, faculty showcase, topper results & online admission form.',
    taglineHi: 'उज्ज्वल भविष्य की शुरुआत — 6 कोर्सेज, अनुभवी फ़ैकल्टी, रिजल्ट्स व ऑनलाइन एडमिशन फ़ॉर्म।',
    desc: 'Highlights faculty credentials, past student selections, transparent ₹2,000–₹10,000 course fees, and paperless admission intake.',
    descHi: 'शिक्षकों का अनुभव, छात्रों के परिणाम, पारदर्शी कोर्स फ़ीस व ऑनलाइन एडमिशन रजिस्ट्रेशन की सुविधा।',
    outcome: 'Paperless Online Admissions',
    outcomeHi: 'ऑनलाइन एडमिशन व फ़ीस स्पष्टता',
    imageSrc: STUDIO_IMAGES.education,
    standaloneUrl: './bhuvika-institute.html',
    whatsappGreeting:
      'Welcome to Bhuvika Institute! Explore our Foundation, Competitive & Computer Certification courses.',
    whatsappGreetingHi:
      'भुविका इंस्टीट्यूट में स्वागत है! फाउंडेशन, प्रतियोगी परीक्षा व कंप्यूटर कोर्स की जानकारी पाएं।',
    whatsappQuickReplies: [
      { en: 'CCC & Tally Computer Course', hi: 'CCC व टैली कंप्यूटर कोर्स' },
      { en: 'Foundation Coaching Fees', hi: 'फाउंडेशन कोचिंग फ़ीस' },
      { en: 'Online Admission Form', hi: 'ऑनलाइन एडमिशन फ़ॉर्म' },
    ],
    items: [
      {
        id: 'bi-1',
        title: 'Job-Ready Computer & Tally GST',
        titleHi: 'कंप्यूटर, CCC व टैली GST कोर्स',
        subtitle: '3–6 months practical lab training with certificate',
        subtitleHi: '3–6 माह की प्रैक्टिकल ट्रेनिंग व सर्टिफ़िकेट',
        priceLabel: '₹4,500',
        numericPrice: 4500,
      },
      {
        id: 'bi-2',
        title: 'Competitive Exam Target Batch',
        titleHi: 'प्रतियोगी परीक्षा टारगेट बैच',
        subtitle: 'Daily practice sheets, doubt counters & weekly ranks',
        subtitleHi: 'डेली प्रैक्टिस शीट व साप्ताहिक रैंकिंग',
        priceLabel: '₹2,500',
        numericPrice: 2500,
      },
    ],
  },
  {
    id: 18,
    category: 'education',
    categoryLabel: 'Smart IAS & PCS Academy',
    categoryLabelHi: 'स्मार्ट IAS व PCS एकेडमी',
    name: 'The Civils Club',
    nameHi: 'द सिविल्स क्लब (The Civils Club)',
    location: 'UPSC & State PCS',
    locationHi: 'UPSC व राज्य PCS',
    tagline: 'Interactive Prelims/Mains syllabus explorer, live fee breakdown & Smart Admission.',
    taglineHi: 'आपका लक्ष्य IAS, हमारी जिम्मेदारी मार्गदर्शन — सिलेबस एक्सप्लोरर व स्मार्ट एडमिशन।',
    desc: 'Lets aspirants toggle UPSC Foundation vs UKPSC/UPPCS State PCS modules, inspect subject hours, and book mentor seats immediately.',
    descHi: 'छात्र UPSC और State PCS सिलेबस, घंटे और फ़ीस ब्रेकडाउन देखकर सीधे एडमिशन स्लॉट बुक कर सकते हैं।',
    outcome: 'High-Intent Aspirant Conversion',
    outcomeHi: 'सीरियस छात्रों की सीधी बुकिंग',
    imageSrc: STUDIO_IMAGES.education,
    standaloneUrl: './the-civils-club.html',
    whatsappGreeting:
      'Welcome to The Civils Club! Compare UPSC Foundation & State PCS batches or download the syllabus.',
    whatsappGreetingHi:
      'द सिविल्स क्लब में स्वागत है! UPSC फाउंडेशन व राज्य PCS बैच की तुलना और सिलेबस पाएं।',
    whatsappQuickReplies: [
      { en: 'UPSC 12-Month Foundation', hi: 'UPSC 12-माह फाउंडेशन' },
      { en: 'UKPSC / State PCS Batch', hi: 'UKPSC / राज्य PCS बैच' },
      { en: 'Smart Admission Call', hi: 'स्मार्ट एडमिशन कॉल' },
    ],
    items: [
      {
        id: 'cc-1',
        title: 'UPSC Civil Services Foundation',
        titleHi: 'UPSC सिविल सेवा फाउंडेशन',
        subtitle: 'History, Polity, Economy, Geography, Ethics & CSAT',
        subtitleHi: 'इतिहास, राजव्यवस्था, अर्थव्यवस्था, भूगोल व CSAT',
        priceLabel: '₹75,000',
        numericPrice: 75000,
      },
      {
        id: 'cc-2',
        title: 'State PCS Complete Batch',
        titleHi: 'स्टेट PCS कम्प्लीट बैच',
        subtitle: 'General Studies + State Special GK + Interview Mock',
        subtitleHi: 'सामान्य अध्ययन + राज्य विशेष GK + मॉक इंटरव्यू',
        priceLabel: '₹55,000',
        numericPrice: 55000,
      },
    ],
  },
  {
    id: 19,
    category: 'education',
    categoryLabel: 'E-Learning & Video Portal',
    categoryLabelHi: 'ई-लर्निंग व वीडियो कोर्स',
    name: 'GyanPath Online Learning',
    nameHi: 'ज्ञानपथ ऑनलाइन लर्निंग',
    location: 'Pan-India Online',
    locationHi: 'संपूर्ण भारत (ऑनलाइन)',
    tagline: 'Video lecture library, downloadable PDF notes & live doubt-solving batches.',
    taglineHi: 'वीडियो कोर्स लाइब्रेरी, PDF नोट्स और लाइव डाउट-सॉल्विंग बैच पोर्टल।',
    desc: 'Monetizes recorded lectures and test notes for teachers & educators—students unlock 3 free preview classes before enrolling via WhatsApp.',
    descHi: 'शिक्षकों और कोचिंग के लिए रिकॉर्डेड वीडियो लेक्चर व PDF नोट्स बेचने और फ्री डेमो देने का स्मार्ट पोर्टल।',
    outcome: 'Pan-India Digital Course Sales',
    outcomeHi: 'पूरे भारत में ऑनलाइन कोर्स सेल',
    imageSrc: STUDIO_IMAGES.education,
    standaloneUrl: './gyanpath-online.html',
    whatsappGreeting:
      'GyanPath Online: Reply with a subject name to unlock 3 free demo lectures & PDF notes!',
    whatsappGreetingHi:
      'ज्ञानपथ ऑनलाइन में स्वागत है: 3 मुफ़्त डेमो लेक्चर और PDF नोट्स पाने के लिए विषय चुनें!',
    whatsappQuickReplies: [
      { en: 'Unlock 3 Free Lectures', hi: '3 फ्री लेक्चर खोलें' },
      { en: 'Full Notes Bundle ₹499', hi: 'संपूर्ण PDF नोट्स ₹499' },
      { en: 'Join Doubt Batch', hi: 'लाइव डाउट बैच जॉइन करें' },
    ],
    items: [
      {
        id: 'gp-1',
        title: 'Complete Video Course + PDF Notes',
        titleHi: 'कम्प्लीट वीडियो कोर्स व PDF नोट्स',
        subtitle: 'Hindi & English medium chapter-wise recorded classes',
        subtitleHi: 'हिंदी व अंग्रेज़ी माध्यम में चैप्टर-वाइज़ वीडियो',
        priceLabel: '₹499',
        numericPrice: 499,
      },
      {
        id: 'gp-2',
        title: '3 Free Sample Lecture Pass',
        titleHi: '3 मुफ़्त डेमो लेक्चर पास',
        subtitle: 'Instant preview access before enrolling',
        subtitleHi: 'दाखिले से पहले 3 क्लासेस मुफ़्त देखें',
        priceLabel: 'मुफ़्त प्रीव्यू',
      },
    ],
  },
  {
    id: 20,
    category: 'gym',
    categoryLabel: 'Gym & Fitness Studio',
    categoryLabelHi: 'जिम व फिटनेस स्टूडियो',
    name: 'Shivay Fitness Club & Gym',
    nameHi: 'शिवाय फिटनेस क्लब व जिम',
    location: 'Sugar Factory Road, Kashipur',
    locationHi: 'शुगर फैक्ट्री रोड, काशीपुर',
    tagline: 'Modern gym membership tiers, trainer booking, and diet plan WhatsApp automation.',
    taglineHi: 'जिम मेंबरशिप प्लान्स, पर्सनल ट्रेनर बुकिंग और डाइट चार्ट ऑटोमेशन पोर्टल।',
    desc: 'Interactive fitness hub offering monthly/quarterly memberships, BMI guidance, workout timings, and instant WhatsApp onboarding.',
    descHi: 'मंथली/क्वार्टरली मेंबरशिप प्लान्स, वर्कआउट टाइमिंग्स और ट्रेनर कंसल्टेशन के लिए संपूर्ण डिजिटल पोर्टल।',
    outcome: '+85 New Monthly Members',
    outcomeHi: '+85 नए मंथली मेंबर्स',
    imageSrc: './assets/aistudio/Screenshot_2026-12-14-16-39-07-267_com.google.android.apps.maps-edit_1c1e46ab.jpg',
    vercelUrl: 'https://shivay-growth-studio-9yya.vercel.app/#/gym',
    standaloneUrl: './master-demo-v2.html',
    whatsappGreeting:
      'Welcome to Shivay Fitness Club! Choose a membership plan, book a trial workout, or ask for a personalized diet consultation.',
    whatsappGreetingHi:
      'शिवाय फिटनेस क्लब में आपका स्वागत है! मेंबरशिप प्लान चुनें या फ्री ट्रायल वर्कआउट बुक करें।',
    whatsappQuickReplies: [
      { en: '1-Month Pass ₹999', hi: '1-महीना पास ₹999' },
      { en: '3-Month Transformation ₹2,499', hi: '3-महीने ट्रांसफॉर्मेशन ₹2,499' },
      { en: 'Book Free Trial Workout', hi: 'फ्री ट्रायल वर्कआउट बुक करें' },
    ],
    items: [
      {
        id: 'gym-1',
        title: 'Monthly Unlimited Gym Membership',
        titleHi: 'मासिक अनलिमिटेड जिम मेंबरशिप',
        subtitle: 'Cardio + Strength equipment + Steam bath access',
        subtitleHi: 'कार्डियो + स्ट्रेंथ उपकरण + स्टीम बाथ एक्सेस',
        priceLabel: '₹999 / माह',
        numericPrice: 999,
      },
      {
        id: 'gym-2',
        title: '3-Month Body Transformation',
        titleHi: '3-महीने बॉडी ट्रांसफॉर्मेशन प्लान',
        subtitle: 'Personal workout routine + customized diet chart',
        subtitleHi: 'कस्टमाइज्ड वर्कआउट रूटीन + पर्सनल डाइट चार्ट',
        priceLabel: '₹2,499',
        numericPrice: 2499,
      },
      {
        id: 'gym-3',
        title: 'Personal Training Slot (1-on-1)',
        titleHi: 'पर्सनल ट्रेनर स्लॉट (1-on-1 कोचिंग)',
        subtitle: 'Certified coach for fast muscle gain or fat loss',
        subtitleHi: 'सर्टिफाइड कोच मार्गदर्शन एवं फॉर्म करेक्शन',
        priceLabel: '₹1,500 / माह',
        numericPrice: 1500,
      },
    ],
  },
  {
    id: 21,
    category: 'salon',
    categoryLabel: 'Salon & Beauty Studio',
    categoryLabelHi: 'सैलून व ब्यूटी स्टूडियो',
    name: 'Glow & Glam Luxury Salon',
    nameHi: 'ग्लो एंड ग्लैम लक्ज़री सैलून',
    location: 'Station Road, Kashipur',
    locationHi: 'स्टेशन रोड, काशीपुर',
    tagline: 'Hair styling, bridal makeovers & slot appointment booking via WhatsApp.',
    taglineHi: 'हेयर स्टाइलिंग, ब्राइडल मेकअप और स्लॉट बुकिंग के लिए डिजिटल सैलून कैटलॉग।',
    desc: 'Live price menu for hair cuts, skin treatments, pre-bridal packages, and instant WhatsApp appointment slot dispatch.',
    descHi: 'हेयर कट, स्किन केयर, ब्राइडल पैकेज रेट-लिस्ट और 24×7 WhatsApp अपॉइंटमेंट बुकिंग डेस्क।',
    outcome: 'Zero Double-Bookings',
    outcomeHi: '100% सटीक अपॉइंटमेंट टाइमिंग',
    imageSrc: STUDIO_IMAGES.fashion,
    standaloneUrl: './master-demo-v2.html',
    whatsappGreeting:
      'Welcome to Glow & Glam Salon Kashipur! Browse our beauty & hair care services or book your slot.',
    whatsappGreetingHi:
      'ग्लो एंड ग्लैम सैलून काशीपुर में आपका स्वागत है! अपनी पसंदीदा सर्विस या ब्राइडल स्लॉट बुक करें।',
    whatsappQuickReplies: [
      { en: 'Hair Spa & Cut ₹599', hi: 'हेयर स्पा व कट ₹599' },
      { en: 'Pre-Bridal Package', hi: 'प्री-ब्राइडल पैकेज' },
      { en: 'Book Slot Today', hi: 'आज का समय बुक करें' },
    ],
    items: [
      {
        id: 'sal-1',
        title: 'Luxe Hair Spa & Precision Cut',
        titleHi: 'लक्स हेयर स्पा व स्टाइल कट',
        subtitle: 'Deep conditioning treatment + relaxing head massage',
        subtitleHi: 'डीप कंडीशनिंग ट्रीटमेंट + हेड मसाज व ब्लो ड्राई',
        priceLabel: '₹599',
        numericPrice: 599,
      },
      {
        id: 'sal-2',
        title: 'HD Bridal Makeover Package',
        titleHi: 'एचडी ब्राइडल मेकओवर पैकेज',
        subtitle: 'Complete bridal makeup, hair styling & saree draping',
        subtitleHi: 'फुल ब्राइडल मेकअप, हेयर स्टाइलिंग व ज्वेलरी सेटिंग',
        priceLabel: '₹7,500',
        numericPrice: 7500,
      },
      {
        id: 'sal-3',
        title: 'Radiance Glow Facial & Clean-up',
        titleHi: 'रेडियंस ग्लो फेशियल व स्किन क्लीन-अप',
        subtitle: 'Instant brightening for weddings & festive occasions',
        subtitleHi: 'त्योहारों व शादियों के लिए इंस्टेंट ब्राइटनिंग ट्रीटमेंट',
        priceLabel: '₹899',
        numericPrice: 899,
      },
    ],
  },
  {
    id: 22,
    category: 'realestate',
    categoryLabel: 'Real Estate & Properties',
    categoryLabelHi: 'रियल एस्टेट व प्रॉपर्टीज',
    name: 'Shivay Properties & Plot Listings',
    nameHi: 'शिवाय प्रॉपर्टीज व प्लॉट लिस्टिंग',
    location: 'Ramnagar Road & Jaspur Road, Kashipur',
    locationHi: 'रामनगर रोड व जसपुर रोड, काशीपुर',
    tagline: 'Verified plots, luxury duplex villas, and commercial shops with site-visit booking.',
    taglineHi: 'वेरिफाइड रेजिडेंशियल प्लॉट्स, लग्जरी विला और कमर्शियल दुकानों की लाइव लिस्टिंग।',
    desc: 'Search homes, filter by budget and property type, inspect carpet areas, and schedule instant WhatsApp site visits.',
    descHi: 'प्लॉट, विला और दुकानों की पूरी जानकारी, लोकेशन, मैप्स और सीधे WhatsApp पर साइट विजिट बुकिंग।',
    outcome: '3x Verified Buyer Inquiries',
    outcomeHi: '3 गुना ज्यादा वेरिफाइड खरीदार',
    imageSrc: './assets/aistudio/Untitled_design_20261214_175056_0000_11441ddd.png',
    standaloneUrl: './shivay-properties.html',
    whatsappGreeting:
      'Welcome to Shivay Properties! Let us know what property type you are exploring (Plot, Villa, Commercial, or Rental).',
    whatsappGreetingHi:
      'शिवाय प्रॉपर्टीज में स्वागत है! काशीपुर में प्लॉट, विला या दुकान देखने के लिए साइट विजिट का समय चुनें।',
    whatsappQuickReplies: [
      { en: 'Plots Under ₹30 Lakh', hi: '₹30 लाख से कम के प्लॉट्स' },
      { en: '3 BHK Luxury Villa', hi: '3 BHK लक्ज़री विला' },
      { en: 'Book Free Site Visit', hi: 'मुफ़्त साइट विजिट बुक करें' },
    ],
    items: [
      {
        id: 're-1',
        title: 'Prime Corner Residential Plot',
        titleHi: 'प्राइम कॉर्नर रेजिडेंशियल प्लॉट',
        subtitle: '200 Gaj (Square Yards) · Registry Ready on Jaspur Road',
        subtitleHi: '200 गज, रजिस्ट्री रेडी, 30 फीट चौड़ी सड़क',
        priceLabel: '₹28 Lakh',
        numericPrice: 2800000,
      },
      {
        id: 're-2',
        title: 'Luxury 3 BHK Independent Duplex Villa',
        titleHi: 'लग्जरी 3 BHK डुप्लेक्स विला',
        subtitle: '1,800 sq.ft built-up with modular kitchen & car porch',
        subtitleHi: '1800 वर्गफीट, मॉड्यूलर किचन, बालकनी व कार पार्किंग',
        priceLabel: '₹75 Lakh',
        numericPrice: 7500000,
      },
      {
        id: 're-3',
        title: 'Main Road Commercial Shop Space',
        titleHi: 'मेन रोड कमर्शियल शॉप / शोरूम',
        subtitle: '350 sq.ft ground floor, heavy footfall location',
        subtitleHi: '350 वर्गफीट, हाई-फुटफॉल मार्केट में रेडी-टू-मूव शॉप',
        priceLabel: '₹45 Lakh',
        numericPrice: 4500000,
      },
    ],
  },
  {
    id: 23,
    category: 'school',
    categoryLabel: 'School & Admissions',
    categoryLabelHi: 'स्कूल व ऑनलाइन एडमिशन',
    name: 'Bright Future Public School',
    nameHi: 'ब्राइट फ्यूचर पब्लिक स्कूल',
    location: 'Bazpur Road, Kashipur',
    locationHi: 'बाज़पुर रोड, काशीपुर',
    tagline: 'Smart school website with class curriculum, digital fee structure, and online admission desk.',
    taglineHi: 'स्मार्ट स्कूल वेबसाइट, क्लास सिलेबस, डिजिटल फीस स्ट्रक्चर और ऑनलाइन एडमिशन फॉर्म।',
    desc: 'Parent information portal displaying labs, sports facilities, bus routes, and automated WhatsApp admission inquiry forms.',
    descHi: 'अभिभावकों के लिए स्कूल इंफ्रास्ट्रक्चर, स्पोर्ट्स फैसिलिटी और ऑनलाइन एडमिशन इन्क्वायरी की सीधी सुविधा।',
    outcome: '+120 Admission Inquiries',
    outcomeHi: '+120 नए एडमिशन आवेदन',
    imageSrc: STUDIO_IMAGES.education,
    standaloneUrl: './master-demo-v2.html',
    whatsappGreeting:
      'Welcome to Bright Future Public School! Enquire about 2026-27 admissions, fee structure, or bus routes.',
    whatsappGreetingHi:
      'ब्राइट फ्यूचर पब्लिक स्कूल में स्वागत है! एडमिशन, क्लास टाइमिंग या बस रूट की जानकारी के लिए मैसेज करें।',
    whatsappQuickReplies: [
      { en: 'Admission Form Link', hi: 'एडमिशन फॉर्म लिंक' },
      { en: 'Class Fee Structure', hi: 'क्लास वाइज फीस स्ट्रक्चर' },
      { en: 'Schedule Campus Visit', hi: 'स्कूल कैंपस विजिट बुक करें' },
    ],
    items: [
      {
        id: 'sch-1',
        title: 'Playgroup to Kindergarten (Pre-Primary)',
        titleHi: 'प्लेग्रुप व किंडरगार्टन (प्री-प्राइमरी एडमिशन)',
        subtitle: 'Activity-based learning with safe modern classrooms',
        subtitleHi: 'एक्टिविटी-बेस्ड लर्निंग, टॉय रूम और सुरक्षित माहौल',
        priceLabel: 'ऑनलाइन फॉर्म ₹0',
      },
      {
        id: 'sch-2',
        title: 'Primary & Middle Wing (Class 1–8)',
        titleHi: 'प्राइमरी व मिडिल विंग (कक्षा 1 से 8)',
        subtitle: 'CBSE pattern with coding labs, arts & sports coaching',
        subtitleHi: 'CBSE पैटर्न, कोडिंग लैब और खेलकूद एक्टिविटीज',
        priceLabel: 'प्रॉस्पेक्टस उपलब्ध',
      },
      {
        id: 'sch-3',
        title: 'Senior Secondary (Science & Commerce)',
        titleHi: 'सीनियर सेकेंडरी (साइंस व कॉमर्स विंग)',
        subtitle: 'Board prep with experienced faculty & science labs',
        subtitleHi: 'एक्सपीरियंस्ड फैकल्टी, आधुनिक लैब व बोर्ड तैयारी',
        priceLabel: 'स्कॉलरशिप टेस्ट',
      },
    ],
  },
  {
    id: 24,
    category: 'mobile',
    categoryLabel: 'Mobile Store & Repair',
    categoryLabelHi: 'मोबाइल स्टोर व रिपेयर',
    name: 'Mobile Mart & Gadget Hub',
    nameHi: 'मोबाइल मार्ट व गैजेट हब',
    location: 'Main Market, Kashipur',
    locationHi: 'मेन मार्केट, काशीपुर',
    tagline: 'Latest smartphones, 0% EMI eligibility check, and doorstep mobile repair booking.',
    taglineHi: 'नए स्मार्टफोन कैटलॉग, 0% EMI कैलकुलेटर और डोरस्टेप मोबाइल रिपेयर बुकिंग पोर्टल।',
    desc: 'Explore brand-wise phones, accessories, screen replacement estimates, and trade-in valuations via WhatsApp.',
    descHi: 'स्मार्टफोन मॉडल, एक्सचेंज ऑफर, स्क्रीन रिपेयर खर्च और EMI डिटेल्स का झटपट WhatsApp रिप्लाई।',
    outcome: '40+ Daily Walk-In Enquiries',
    outcomeHi: '40+ दैनिक दुकान पूछताछ',
    imageSrc: './assets/aistudio/IMG_20261215_090055_0721889a.jpg',
    standaloneUrl: './master-demo-v2.html',
    whatsappGreeting:
      'Welcome to Mobile Mart Kashipur! Check 0% EMI on any phone, book a fast repair, or browse accessories.',
    whatsappGreetingHi:
      'मोबाइल मार्ट काशीपुर में आपका स्वागत है! नए 5G फोन, 0% EMI या स्क्रीन रिपेयर की जानकारी पाएं।',
    whatsappQuickReplies: [
      { en: 'Check 0% EMI on Phone', hi: '0% EMI पर फोन चेक करें' },
      { en: 'Screen Repair Estimate', hi: 'स्क्रीन रिपेयर खर्च जानें' },
      { en: 'Exchange Value of Old Phone', hi: 'पुराने फोन का एक्सचेंज रेट' },
    ],
    items: [
      {
        id: 'mob-1',
        title: '5G Smartphone Zero-Downpayment Scheme',
        titleHi: '5G स्मार्टफोन जीरो डाउनपेमेंट स्कीम',
        subtitle: 'Instant paperless finance check with Aadhaar & PAN',
        subtitleHi: 'आधार व पैन कार्ड पर 5 मिनट में आसान किश्त सुविधा',
        priceLabel: '₹0 डाउनपेमेंट',
      },
      {
        id: 'mob-2',
        title: 'Express Display & Battery Replacement',
        titleHi: 'एक्सप्रेस डिस्प्ले व बैटरी रिप्लेसमेंट',
        subtitle: 'Original parts with 90-day warranty in 60 minutes',
        subtitleHi: 'ओरिजिनल पार्ट्स, 90 दिन वारंटी और 60 मिनट में रेडी',
        priceLabel: '₹799 से शुरू',
        numericPrice: 799,
      },
      {
        id: 'mob-3',
        title: 'Premium Fast Charger & TWS Earbuds Pack',
        titleHi: 'फास्ट चार्जर व TWS ईयरबड्स कॉम्बो',
        subtitle: 'High-speed charging adaptor, braided cable & bluetooth earbuds',
        subtitleHi: '65W सुपरफास्ट चार्जर + नॉइज़-कैंसलिंग वायरलेस ईयरबड्स',
        priceLabel: '₹999',
        numericPrice: 999,
      },
    ],
  },
  {
    id: 25,
    category: 'agencies',
    categoryLabel: 'Agencies & SaaS Automation',
    categoryLabelHi: 'एजेंसियां व SaaS ऑटोमेशन',
    name: 'BakeFlow & Kitchen Automation SaaS',
    nameHi: 'बेकफ़्लो व किचन ऑटोमेशन SaaS',
    location: 'Cloud Platform / Kashipur Studio',
    locationHi: 'क्लाउड प्लैटफ़ॉर्म / काशीपुर स्टूडियो',
    tagline: 'Cloud-hosted order dispatch, live kitchen tickets, and automated customer notifications.',
    taglineHi: 'क्लाउड ऑर्डर डिस्पैच, लाइव किचन टिकट और ऑटोमेटेड कस्टमर नोटिफिकेशन सूट।',
    desc: 'SaaS workflows designed for multi-order management, kitchen display systems, and automated customer WhatsApp bills.',
    descHi: 'ऑर्डर मैनेजमेंट, किचन डिस्प्ले सिस्टम और ऑटोमेटेड WhatsApp बिलिंग के लिए फुल-स्टैक SaaS।',
    outcome: '100% Paperless Order Management',
    outcomeHi: '100% पेपरलेस ऑर्डर ट्रैकिंग',
    imageSrc: './assets/aistudio/IMG_20261215_090055_0721889a.jpg',
    vercelUrl: 'https://shivay-growth-studio-9yya.vercel.app/#/bakeflow',
    standaloneUrl: './master-demo-v2.html',
    whatsappGreeting:
      'Welcome to BakeFlow SaaS demo! Explore automated order dispatch, live kitchen queues, and automated WhatsApp billing.',
    whatsappGreetingHi:
      'बेकफ़्लो SaaS डेमो में आपका स्वागत है! आर्डर डिस्पैच, किचन स्क्रीन और ऑटोमेटेड बिलिंग का लाइव अनुभव लें।',
    whatsappQuickReplies: [
      { en: 'Live POS Demo', hi: 'लाइव POS डेमो देखें' },
      { en: 'Kitchen Display System', hi: 'किचन डिस्प्ले सिस्टम' },
      { en: 'WhatsApp Billing Flow', hi: 'WhatsApp ऑटो-बिलिंग' },
    ],
    items: [
      {
        id: 'saas-1',
        title: 'BakeFlow Cloud Kitchen POS Engine',
        titleHi: 'बेकफ़्लो क्लाउड किचन POS इंजन',
        subtitle: 'Real-time multi-table and takeaway order management',
        subtitleHi: 'रियल-टाइम टेबल व टेकअवे आर्डर मैनेजमेंट',
        priceLabel: 'क्लाउड SaaS',
      },
      {
        id: 'saas-2',
        title: 'Automated WhatsApp Customer Bill Dispatch',
        titleHi: 'ऑटोमेटेड WhatsApp कस्टमर बिल डिस्पैच',
        subtitle: 'Instant PDF bill + UPI QR code sent upon order confirmation',
        subtitleHi: 'ऑर्डर होते ही कस्टमर को तुरंत WhatsApp बिल व UPI QR कोड',
        priceLabel: 'ऑटोमेशन',
      },
    ],
  },
  {
    id: 26,
    category: 'healthcare',
    categoryLabel: 'Pharmacy & Healthcare',
    categoryLabelHi: 'फार्मेसी व स्वास्थ्य',
    name: 'Madaan Medicose & 3D Pharmacy',
    nameHi: 'मदान मेडिकोज़ व 3D फार्मेसी',
    location: 'Kashipur, Uttarakhand',
    locationHi: 'काशीपुर, उत्तराखंड',
    tagline: 'Upload doctor prescription on WhatsApp, get medicine home delivery in 30 minutes.',
    taglineHi: 'WhatsApp पर डॉक्टर का पर्चा भेजें और 30 मिनट में दवाइयों की होम डिलीवरी पाएं।',
    desc: 'Interactive 3D medical portal with prescription upload, wellness products catalogue, and healthcare consultation desk.',
    descHi: 'डॉक्टर पर्चा अपलोड, वेलनेस प्रोडक्ट्स और तुरंत दवा डिलीवरी के लिए 3D फार्मेसी स्टोर।',
    outcome: '30-Min Medicine Delivery',
    outcomeHi: '30 मिनट में लोकल दवा डिलीवरी',
    imageSrc: './assets/aistudio/Screenshot_2026-12-14-16-39-07-267_com.google.android.apps.maps-edit_1c1e46ab.jpg',
    vercelUrl: 'https://shivay-growth-studio-9yya.vercel.app/#/medical',
    standaloneUrl: './madaan-medicose.html',
    whatsappGreeting:
      'Welcome to Madaan Medicose Kashipur! Upload your prescription photo or tell us the medicine names for fast delivery.',
    whatsappGreetingHi:
      'मदान मेडिकोज़ में नमस्ते! अपने डॉक्टर का पर्चा भेजें या ज़रूरी दवाइयों की लिस्ट WhatsApp करें।',
    whatsappQuickReplies: [
      { en: 'Upload Doctor Prescription', hi: 'डॉक्टर का पर्चा भेजें' },
      { en: 'Check Medicine Stock', hi: 'दवा उपलब्धता चेक करें' },
      { en: 'Emergency 30-Min Delivery', hi: 'इमरजेंसी 30 मिनट डिलीवरी' },
    ],
    items: [
      {
        id: 'med-1',
        title: 'Prescription Photo Instant Medicine Delivery',
        titleHi: 'डॉक्टर पर्चा फोटो से तुरंत दवा डिलीवरी',
        subtitle: '100% genuine medicines checked by certified pharmacist',
        subtitleHi: 'सर्टिफाइड फार्मासिस्ट द्वारा वेरिफाइड 100% असली दवाइयां',
        priceLabel: '30 मिनट डिलीवरी',
      },
      {
        id: 'med-2',
        title: 'Family Monthly Medicine & Wellness Box',
        titleHi: 'फैमिली मंथली मेडिसिन व वेलनेस बॉक्स',
        subtitle: 'BP, Sugar, multivitamins and regular health supplements',
        subtitleHi: 'बीपी, शुगर, मल्टीविटामिन और नियमित मासिक दवाएं',
        priceLabel: '₹750 से शुरू',
        numericPrice: 750,
      },
    ],
  },
  {
    id: 27,
    category: 'fashion',
    categoryLabel: 'Fashion Store & SaaS',
    categoryLabelHi: 'फ़ैशन स्टोर व SaaS',
    name: 'Yash Cloth House · Live Vercel Store',
    nameHi: 'यश क्लॉथ हाउस · लाइव Vercel स्टोर',
    location: 'Sugar Factory Road, Kashipur',
    locationHi: 'शुगर फैक्ट्री रोड, काशीपुर',
    tagline: 'Live Vercel clothing store with digital fabric catalogue and direct WhatsApp ordering.',
    taglineHi: 'लाइव Vercel क्लॉथिंग स्टोर, डिजिटल फैब्रिक कैटलॉग और डायरेक्ट WhatsApp ऑर्डरिंग।',
    desc: 'Complete apparel showcase featuring suits, kurtis, menswear, and festive collections with live cart and order dispatch.',
    descHi: 'सूट, कुर्ती, मेन्सवियर और फेस्टिव कलेक्शन के लिए संपूर्ण डिजिटल शॉपिंग कैटलॉग।',
    outcome: '0% Marketplace Commission',
    outcomeHi: 'सीधे ग्राहकों से 100% आर्डर',
    imageSrc: STUDIO_IMAGES.fashion,
    vercelUrl: 'https://yashcloth.vercel.app/',
    standaloneUrl: './yash-cloth-house.html',
    whatsappGreeting:
      'Namaste! Welcome to Yash Cloth House. Explore our designer suit fabrics, festive sarees, and menswear lengths.',
    whatsappGreetingHi:
      'यश क्लॉथ हाउस में आपका स्वागत है! नए ब्राइडल सूट, कॉटन ड्रेस मटेरियल व मेन्सवियर फैब्रिक देखें।',
    whatsappQuickReplies: [
      { en: 'Designer Suit Collection', hi: 'डिज़ाइनर सूट कलेक्शन' },
      { en: 'Festive Kurti Plazo Set', hi: 'फ़ेस्टिव कुर्ती प्लाज़ो सेट' },
      { en: 'Visit Yash Cloth House', hi: 'दुकान विज़िट लोकेशन' },
    ],
    items: [
      {
        id: 'ych-1',
        title: 'Chanderi Silk Partywear Suit Material',
        titleHi: 'चंदेरी सिल्क पार्टीवियर सूट मटेरियल',
        subtitle: 'Heavy embroidered neck with pure banarasi dupatta',
        subtitleHi: 'एंब्रॉयडरी वर्क कुर्ता, मैचिंग बॉटम व बनारसी दुपट्टा',
        priceLabel: '₹1,450',
        numericPrice: 1450,
      },
      {
        id: 'ych-2',
        title: 'Daily Casual Pure Cotton Kurti Length',
        titleHi: 'प्योर कॉटन कुर्ती व प्लाज़ो कॉम्बो',
        subtitle: 'Breathable summer-friendly fast colour cotton fabric',
        subtitleHi: 'गर्मियों के लिए आरामदायक ब्रीदेबल कॉटन फैब्रिक',
        priceLabel: '₹850',
        numericPrice: 850,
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
    title: 'Social Media Management',
    titleHi: 'सोशल मीडिया मैनेजमेंट',
    summary:
      'Consistent Instagram, Facebook & YouTube presence with monthly content calendars, festive posts, reels, and active comment/DM replies.',
    summaryHi:
      'Instagram, Facebook और YouTube पर लगातार कंटेंट, मंथली पोस्ट कैलेंडर, रील्स और ग्राहकों के कमेंट्स व मैसेज का जवाब।',
    deliverables: ['Monthly Content Calendar', 'Post & Reels Design', 'Page Handling & Replies'],
    deliverablesHi: ['मंथली कंटेंट कैलेंडर', 'पोस्ट व रील्स डिज़ाइन', 'पेज मैनेजमेंट व रिप्लाई'],
  },
  {
    number: '02.',
    title: 'Meta Ads (Facebook + Instagram)',
    titleHi: 'Meta Ads (फ़ेसबुक + इंस्टाग्राम)',
    summary:
      'Hyper-local 5 km – 25 km radius ad campaigns engineered for real showroom walk-ins, WhatsApp enquiries, and measurable local sales.',
    summaryHi:
      'काशीपुर व आसपास के 5–25 किमी दायरे में टारगेटेड विज्ञापन ताकि असली ग्राहक कॉल और WhatsApp पूछताछ पाएं।',
    deliverables: ['5–25 km Radius Ads', 'Click-to-WhatsApp Ads', 'Lead & Sales Funnels'],
    deliverablesHi: ['लोकल रेडियस टारगेटिंग', 'डायरेक्ट WhatsApp Ads', 'लीड व सेल्स कैंपेन'],
  },
  {
    number: '03.',
    title: 'Google Ads & Local Search SEO',
    titleHi: 'Google Ads और लोकल सर्च SEO',
    summary:
      'Capture high-intent buyers actively searching on Google Search and YouTube across Kashipur, Rudrapur, Ramnagar, and Haldwani.',
    summaryHi:
      'Google पर आपकी सर्विस खोज रहे ग्राहकों तक सीधे पहुँचें — कीवर्ड ऑप्टिमाइज़ेशन और टारगेटेड सर्च कैंपेन के साथ।',
    deliverables: ['Local SEO Setup', 'Keyword Optimization', 'Search & Display Ads'],
    deliverablesHi: ['लोकल SEO सेटअप', 'कीवर्ड ऑप्टिमाइज़ेशन', 'सर्च व डिस्प्ले विज्ञापन'],
  },
  {
    number: '04.',
    title: 'Google Business Profile & Maps Ranking',
    titleHi: 'Google Business Profile व Maps रैंकिंग',
    summary:
      'Rank in the top 3 map results so local customers trust your ratings, view fresh photos, and tap Call or Directions immediately.',
    summaryHi:
      'Google Maps पर आपका बिज़नेस सबसे ऊपर, सत्यापित और भरोसेमंद दिखे — ज़्यादा कॉल्स और शोरूम विज़िट के लिए।',
    deliverables: ['Profile Verification', 'Photos & Review Strategy', 'Top-3 Map Ranking'],
    deliverablesHi: ['प्रोफ़ाइल वेरिफ़िकेशन', 'फ़ोटो व रिव्यू सिस्टम', 'लोकल मैप रैंकिंग'],
  },
  {
    number: '05.',
    title: 'Custom Websites & Ordering Portals',
    titleHi: 'कस्टम बिज़नेस वेबसाइट व डायरेक्ट ऑर्डरिंग पोर्टल',
    summary:
      'Fast, mobile-first bilingual websites built around direct customer actions—food orders, table bookings, saree catalogues, or coaching admissions with 0% aggregator commission.',
    summaryHi:
      'तेज़, मोबाइल-फ़र्स्ट द्विभाषी वेबसाइट्स जो सीधे ग्राहक से ऑर्डर, टेबल बुकिंग या एडमिशन इन्क्वायरी लाती हैं—बिना किसी थर्ड-पार्टी कमीशन के।',
    deliverables: ['HI/EN Bilingual Pages', 'Direct Cart to WhatsApp', 'Sub-Second 4G Load'],
    deliverablesHi: ['हिंदी + अंग्रेज़ी सपोर्ट', 'सीधा WhatsApp चेकआउट', 'फ़ास्ट 4G मोबाइल स्पीड'],
    spanTwo: true,
  },
  {
    number: '06.',
    title: 'WhatsApp Marketing & CRM Automation',
    titleHi: 'WhatsApp मार्केटिंग, ऑटोमेशन बॉट व CRM',
    summary:
      'Automated greeting menus, catalogue links, appointment confirmations, and scheduled UPI payment reminders so no local lead goes cold.',
    summaryHi:
      '24×7 ऑटोमेटेड कैटलॉग रिप्लाई, अपॉइंटमेंट कन्फर्मेशन, ब्रॉडकास्ट और UPI पेमेंट रिमाइंडर ताकि कोई भी ग्राहक न छूटे।',
    deliverables: ['24×7 Auto-Reply Menus', 'UPI Fee Reminders', 'Order & Lead Queue'],
    deliverablesHi: ['24×7 ऑटो-रिप्लाई बॉट', 'UPI पेमेंट रिमाइंडर', 'ऑर्डर व लीड ट्रैकिंग'],
    spanTwo: true,
  },
  {
    number: '07.',
    title: 'Branding & Creative Suite',
    titleHi: 'ब्रांडिंग व क्रिएटिव डिज़ाइन',
    summary:
      'Unified brand identity from logo design to festive posters, digital menus, packaging, and showroom banners that build instant trust.',
    summaryHi:
      'लोगो से लेकर फ़ेस्टिव पोस्टर, डिजिटल मेन्यू, बैनर और पैकेजिंग तक — आपके ब्रांड की एक प्रीमियम पहचान।',
    deliverables: ['Logo & Brand Identity', 'Festival & Offer Posters', 'Digital Menu & Packaging'],
    deliverablesHi: ['लोगो व ब्रांड आइडेंटिटी', 'त्योहार व ऑफ़र पोस्टर', 'मेन्यू व पैकेजिंग डिज़ाइन'],
  },
  {
    number: '08.',
    title: 'Content & Reels Production',
    titleHi: 'कंटेंट व रील्स प्रोडक्शन',
    summary:
      'Local Hindi/Hinglish storytelling, founder videos, and product showcase reels scripted and edited for high organic shares.',
    summaryHi:
      'लोकल भाषा में स्क्रिप्ट, वीडियो शूट मार्गदर्शन और ट्रेंडिंग एडिटिंग से ऑर्गेनिक रीच और ग्राहक विश्वास बढ़ाएं।',
    deliverables: ['Hindi + Hinglish Scripts', 'Editing & Captions', 'Trend-Based Reels'],
    deliverablesHi: ['हिंदी/हिंग्लिश स्क्रिप्ट', 'एडिटिंग व कैप्शन', 'ट्रेंडिंग रील्स प्रोडक्शन'],
  },
  {
    number: '09.',
    title: 'Transparent Monthly Reporting',
    titleHi: 'पारदर्शी मासिक रिपोर्टिंग व ग्रोथ प्लान',
    summary:
      'Clear monthly scorecards showing phone calls, WhatsApp leads, ad spend efficiency, and next-month growth actions—never vanity metrics.',
    summaryHi:
      'हर महीने साफ़ रिपोर्ट — कितने कॉल्स आए, कितनी WhatsApp लीड्स बनीं, और अगले महीने स्केल कैसे करना है।',
    deliverables: ['Calls & Leads Report', 'Bi-Weekly ROI Audit', 'Next-Month Strategy'],
    deliverablesHi: ['कॉल व लीड रिपोर्ट', 'हर 15 दिन में समीक्षा', 'अगले माह की योजना'],
    spanTwo: true,
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery Call & Local Audit',
    titleHi: 'फ़्री डिस्कवरी कॉल व लोकल ऑडिट',
    desc: 'We review your current Google listing, Instagram presence, target customer, and Kashipur competitors completely free.',
    descHi: 'आपका बिज़नेस, टारगेट ग्राहक, Google प्रोफ़ाइल और लोकल प्रतिस्पर्धियों को समझते हैं — बिल्कुल मुफ़्त।',
  },
  {
    number: '02',
    title: 'Strategy & System Build',
    titleHi: 'रणनीति, वेबसाइट व कंटेंट निर्माण',
    desc: 'We build your bilingual website, configure WhatsApp catalogue flows, and prepare a custom budget-fit monthly plan.',
    descHi: 'आपके बजट व लक्ष्य के अनुसार द्विभाषी वेबसाइट, WhatsApp ऑर्डर फ्लो और हिंदी + अंग्रेज़ी क्रिएटिव्स तैयार करते हैं।',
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
    title: 'Report & Scale Growth',
    titleHi: 'मासिक रिपोर्ट और बिज़नेस ग्रोथ',
    desc: 'Every month you receive clear numbers on phone calls, WhatsApp leads, and ad ROI—scaling what converts best.',
    descHi: 'हर महीने आपको कॉल्स, WhatsApp लीड्स और विज्ञापन परिणामों की पारदर्शी रिपोर्ट मिलती है और विजेता कैंपेन स्केल होते हैं।',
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
    name: 'Yash Agarwal',
    nameHi: 'यश अग्रवाल',
    role: 'Proprietor',
    roleHi: 'संचालक',
    organization: 'Yash Cloth House, Kashipur',
    organizationHi: 'यश क्लॉथ हाउस, काशीपुर',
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

export interface WorkShowcaseItem {
  id: string;
  sector: string;
  sectorHi: string;
  title: string;
  titleHi: string;
  desc: string;
  descHi: string;
  metric: string;
  metricHi: string;
  imageSrc?: string;
  accentGradient: string;
  demoId?: number;
}

export const WORK_SHOWCASE: WorkShowcaseItem[] = [
  {
    id: 'restaurant',
    sector: 'Hospitality · Dining',
    sectorHi: 'रेस्टोरेंट व डाइनिंग',
    title: 'Heritage Restaurant & Dining',
    titleHi: 'शिवाय हेरिटेज रेस्टोरेंट',
    desc: 'Social media + Google Business Profile management and direct bilingual WhatsApp table reservations.',
    descHi: 'सोशल मीडिया, Google Business Profile और सीधी WhatsApp टेबल बुकिंग सिस्टम।',
    metric: 'Table & takeaway enquiries',
    metricHi: 'डायरेक्ट टेबल व टेकअवे बुकिंग',
    imageSrc: STUDIO_IMAGES.food,
    accentGradient: 'linear-gradient(135deg, #4c0d19 0%, #9f1239 55%, #b45309 100%)',
    demoId: 2,
  },
  {
    id: 'fitness',
    sector: 'Fitness & Wellness',
    sectorHi: 'फ़िटनेस व जिम',
    title: 'Local Gym & Studio',
    titleHi: 'लोकल जिम व फ़िटनेस स्टूडियो',
    desc: 'Meta ads campaign + automated UPI fee reminder funnel structured for monthly membership leads.',
    descHi: 'मंथली मेंबरशिप लीड्स, ट्रायल पास और ऑटोमेटेड UPI फ़ीस रिमाइंडर सिस्टम।',
    metric: 'Membership lead funnel',
    metricHi: 'मेंबरशिप लीड फ़नल',
    accentGradient: 'linear-gradient(135deg, #1e1b4b 0%, #3730a3 55%, #0284c7 100%)',
    demoId: 7,
  },
  {
    id: 'retail',
    sector: 'Retail & Kirana',
    sectorHi: 'रिटेल व किराना स्टोर',
    title: 'Product & Kirana Brand',
    titleHi: 'प्रकाश मार्ट व रिटेल स्टोर',
    desc: 'Branding, monthly ration combo catalogues, and direct WhatsApp basket ordering.',
    descHi: 'ब्रांडिंग, मंथली राशन कॉम्बो और सीधा WhatsApp बास्केट ऑर्डरिंग सेटअप।',
    metric: 'Direct catalogue orders',
    metricHi: 'सीधे कैटलॉग व राशन ऑर्डर',
    imageSrc: STUDIO_IMAGES.food,
    accentGradient: 'linear-gradient(135deg, #064e3b 0%, #047857 55%, #b45309 100%)',
    demoId: 3,
  },
  {
    id: 'realestate',
    sector: 'Real Estate',
    sectorHi: 'रियल एस्टेट व प्रॉपर्टी',
    title: 'Property & Plot Listings',
    titleHi: 'प्रॉपर्टी व प्लॉट लिस्टिंग',
    desc: 'High-intent landing page + Google Search Ads built for verified local property site visits.',
    descHi: 'वेरिफ़ाइड खरीदारों की साइट विज़िट के लिए हाई-इरादा लैंडिंग पेज व Google विज्ञापन।',
    metric: 'Verified buyer leads',
    metricHi: 'वेरिफ़ाइड प्रॉपर्टी लीड्स',
    accentGradient: 'linear-gradient(135deg, #35100f 0%, #7c2d12 55%, #a16207 100%)',
  },
  {
    id: 'fashion',
    sector: 'Fashion & Bridal',
    sectorHi: 'फ़ैशन व ब्राइडल बुटीक',
    title: 'Yash Cloth House & Shree Vinayak',
    titleHi: 'यश क्लॉथ हाउस व श्री विनायक बुटीक',
    desc: 'Instagram reels calendar, festive collection lookbook, and showroom fitting appointment booking.',
    descHi: 'इंस्टाग्राम रील्स कैलेंडर, ब्राइडल लुकबुक और शोरूम फिटिंग अपॉइंटमेंट बुकिंग।',
    metric: 'Seasonal showroom footfall',
    metricHi: 'सीज़नल शोरूम विज़िट बढ़त',
    imageSrc: STUDIO_IMAGES.fashion,
    accentGradient: 'linear-gradient(135deg, #6b1224 0%, #be123c 55%, #c9a45c 100%)',
    demoId: 4,
  },
  {
    id: 'education',
    sector: 'Education & Coaching',
    sectorHi: 'शिक्षा व कोचिंग संस्थान',
    title: 'Diksha Classes & IAS Coaching',
    titleHi: 'दीक्षा क्लासेस व नालंदा IAS',
    desc: 'Class 6–12 & UPSC admission campaign with batch schedule finder and WhatsApp counselling follow-up.',
    descHi: 'बैच टाइमिंग फ़ाइंडर, मुफ़्त डेमो क्लास फ़ॉर्म और ऑटोमेटेड WhatsApp काउंसलिंग फ़्लो।',
    metric: 'Batch demo bookings',
    metricHi: 'डेमो क्लास व एडमिशन बुकिंग',
    imageSrc: STUDIO_IMAGES.education,
    accentGradient: 'linear-gradient(135deg, #10234d 0%, #174b91 55%, #ff7900 100%)',
    demoId: 6,
  },
];

export const ABOUT_COMMITMENTS = [
  {
    en: 'Clear monthly deliverables — zero hidden retainers or jargon',
    hi: 'हर महीने स्पष्ट डिलीवरी — कोई जटिल टेक्निकल उलझन नहीं',
  },
  {
    en: 'Deep local Indian market context with Hindi & English creatives',
    hi: 'स्थानीय भारतीय बाज़ार की समझ और हिंदी + अंग्रेज़ी दोनों भाषाओं में कंटेंट',
  },
  {
    en: 'Transparent ROI reporting on phone calls & WhatsApp enquiries',
    hi: 'हर कॉल और WhatsApp लीड का पारदर्शी मासिक हिसाब व सीधी बातचीत',
  },
  {
    en: 'Flexible custom packages built for shops, coaching & clinics',
    hi: 'दुकानों, कोचिंग संस्थानों और क्लिनिक के लिए लचीले कस्टम पैकेज',
  },
];

export const SERVICE_CITIES = [
  { en: 'Kashipur', hi: 'काशीपुर' },
  { en: 'Rudrapur', hi: 'रुद्रपुर' },
  { en: 'Haldwani', hi: 'हल्द्वानी' },
  { en: 'Ramnagar', hi: 'रामनगर' },
  { en: 'Jaspur', hi: 'जसपुर' },
  { en: 'Bazpur', hi: 'बाज़पुर' },
  { en: 'Pantnagar', hi: 'पंतनगर' },
  { en: 'Pan-India Remote', hi: 'संपूर्ण भारत (ऑनलाइन)' },
];

export interface PitchGuideItem {
  id: string;
  number: string;
  title: string;
  titleEn: string;
  pitchHindi: string;
  pitchEnglish: string;
  recommendedDemoId: number;
  highlightBenefit: string;
}

export const CLIENT_PITCH_GUIDES: PitchGuideItem[] = [
  {
    id: 'pitch-food',
    number: '01',
    title: 'फ़ूड, बेकरी और ग्रोसरी बिज़नेस को क्या लाभ मिलता है?',
    titleEn: 'How Food, Bakery & Kirana Businesses Benefit',
    pitchHindi:
      '“Zomato/Swiggy को 25–30% कमीशन देने के बजाय आपकी अपनी डिजिटल मेन्यू वेबसाइट और WhatsApp ऑर्डरिंग सिस्टम होगा। ग्राहक लिंक खोलकर सीधे अपना केक, थाली या राशन लिस्ट चुनेंगे और पूरा ऑर्डर आपके WhatsApp पर 0% कमीशन के साथ आएगा।”',
    pitchEnglish:
      'Instead of paying 25–30% marketplace commission on every order, your customers browse your own digital menu and send confirmed orders straight to your WhatsApp with 0% commission.',
    recommendedDemoId: 1,
    highlightBenefit: '0% Commission · Direct Repeat Customers',
  },
  {
    id: 'pitch-fashion',
    number: '02',
    title: 'फ़ैशन, साड़ी और बुटीक शोरूम कैसे बढ़ते हैं?',
    titleEn: 'How Saree Showrooms & Boutiques Grow Walk-Ins',
    pitchHindi:
      '“बार-बार ग्राहक को WhatsApp पर 50 फ़ोटो अलग-अलग भेजने की ज़रूरत नहीं। आपकी कैटलॉग वेबसाइट पर नया ब्राइडल या फ़ेस्टिव कलेक्शन प्राइस के साथ दिखेगा—ग्राहक पसंदीदा ड्रेस चुनकर फिटिंग अपॉइंटमेंट सीधे WhatsApp पर बुक कर पाएंगे।”',
    pitchEnglish:
      'Replace endless manual photo forwarding with a curated lookbook website where families shortlist designs, check ranges, and book showroom fittings directly via WhatsApp.',
    recommendedDemoId: 4,
    highlightBenefit: 'Curated Lookbook · Fitting Appointments',
  },
  {
    id: 'pitch-education',
    number: '03',
    title: 'कोचिंग, स्कूल और एजुकेशन संस्थानों में ऑटोमेशन कैसे काम करता है?',
    titleEn: 'How Coaching & Academies Automate Admissions',
    pitchHindi:
      '“हर नए छात्र या अभिभावक के फोन पर बार-बार बैच टाइमिंग और फ़ीस समझाने में समय खर्च नहीं होगा। आपकी वेबसाइट और WhatsApp ऑटोमेशन बॉट 24 घंटे खुद कोर्स डिटेल, सिलेबस और फ्री डेमो क्लास की बुकिंग कलेक्ट करेगा।”',
    pitchEnglish:
      'Automate repetitive fee, syllabus, and batch-timing calls. Parents and students explore batches online and book free demo classes 24×7 with instant WhatsApp confirmation.',
    recommendedDemoId: 6,
    highlightBenefit: '24×7 Demo Bookings · Automated Fee Info',
  },
];

export interface FaqItem {
  id: string;
  qEn: string;
  qHi: string;
  aEn: string;
  aHi: string;
}

export const STUDIO_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    qEn: 'How much time does it take to launch a business website & WhatsApp bot?',
    qHi: 'वेबसाइट और WhatsApp ऑटोमेशन बॉट लाइव होने में कितना समय लगता है?',
    aEn: 'Standard bilingual storefront & WhatsApp enquiry systems go live within 5–7 working days after your discovery audit and catalog/photo onboarding.',
    aHi: 'फ़्री ऑडिट और आपके कैटलॉग/फ़ोटो मिलने के बाद 5 से 7 कार्यदिवसों में आपकी द्विभाषी वेबसाइट और WhatsApp बॉट लाइव हो जाता है।',
  },
  {
    id: 'faq-2',
    qEn: 'Why are pricing plans listed as Custom Quote instead of fixed rates?',
    qHi: 'पैकेज की कीमतें फिक्स्ड होने के बजाय "कस्टम कोट" क्यों रखी गई हैं?',
    aEn: 'Every shop, clinic, or coaching academy has different city competition, creative volume, and ad budget goals. Custom quotes ensure you only pay for services you actively need.',
    aHi: 'हर दुकान, क्लिनिक या कोचिंग संस्थान की ज़रूरत, शहर और विज्ञापन बजट अलग होता है। कस्टम कोट से आप केवल उन्हीं सेवाओं का शुल्क देते हैं जिनकी आपको वास्तव में ज़रूरत है।',
  },
  {
    id: 'faq-3',
    qEn: 'Do you create content and ads in both Hindi and English?',
    qHi: 'क्या आप रील्स, पोस्ट और विज्ञापन हिंदी व अंग्रेज़ी दोनों भाषाओं में बनाते हैं?',
    aEn: 'Yes. All websites, Instagram reels, ad copy, and WhatsApp bot flows are crafted natively in Hindi, English, or Hinglish tailored to Indian buyers.',
    aHi: 'हाँ। हम वेबसाइट, इंस्टाग्राम रील्स, विज्ञापन और WhatsApp बॉट के जवाब आपकी पसंद के अनुसार शुद्ध हिंदी, अंग्रेज़ी या हिंग्लिश में तैयार करते हैं।',
  },
  {
    id: 'faq-4',
    qEn: 'Do you serve businesses outside Kashipur as well?',
    qHi: 'क्या आप काशीपुर के बाहर दूसरे शहरों में भी सेवाएं देते हैं?',
    aEn: 'Yes. While our studio desk is on Sugar Factory Road, Kashipur (Uttarakhand), we manage campaigns across Rudrapur, Haldwani, Ramnagar, Jaspur, Bazpur, and Pan-India remotely.',
    aHi: 'जी हाँ। हमारा ऑफिस शुगर फ़ैक्टरी रोड, काशीपुर में है और हम रुद्रपुर, हल्द्वानी, रामनगर, जसपुर, बाज़पुर सहित पूरे भारत के बिज़नेस के लिए काम करते हैं।',
  },
];

export const industryCategories = [
  "Gym", "Salon", "Real Estate", "School", "Mobile", "Agencies"
];

export const liveDemos = {
  "Food & Grocery": [
    { name: "Weekend Kitchen", image: "/images/weekend-kitchen.jpg", status: "update-image", link: "./foodcosta.html" },
    { name: "Shivay 1964", image: "/images/shivay-1964.jpg", status: "update-image", link: "./shivay-since-1964.html" },
    { name: "Prakash Mart", image: "/images/prakash-mart.jpg", status: "update-image", link: "./prakash-mart.html" },
    { name: "Veggie Hub", image: "/images/veggie-hub.jpg", status: "update-image", link: "./kashipur-vegetable-hub.html" },
    { name: "Kashipur Vegetable Hub", image: "/images/kashipur-veg.jpg", status: "update-image", link: "./kashipur-vegetable-hub.html" },
    { name: "Tiwari Ji Tiffin", image: "/images/tiwari-tiffin.jpg", status: "ok", link: "./tiwari-ji-tiffin.html" },
    { name: "XYZ Basket Shopping", image: "/images/xyz-basket.jpg", status: "ok", link: "./xyz-basket.html" }
  ],
  "Fitness & Wellness": [
    { name: "Local Gym & Studio", image: "/images/gym-missing.jpg", status: "add-image", link: "./smilecare-dental.html" },
    { name: "Product & Kirana Brand", image: "/images/kirana-brand.jpg", status: "update-image", link: "./prakash-mart.html" }
  ],
  "Real Estate": [
    { name: "Property & Plot Listings", image: "/images/real-estate-missing.jpg", status: "add-image", link: "./property-listing.html" }
  ],
  "All Industry Dummy": [
    { name: "Dummy Working Website Demo", link: "./foodcosta.html", status: "working-demo" }
  ]
};

export const VERCEL_ECOSYSTEM_LINKS = {
  yashCloth: 'https://yashcloth.vercel.app/',
  bakery: 'https://shivay-growth-studio-9yya.vercel.app/#/bakery',
  medical: 'https://shivay-growth-studio-9yya.vercel.app/#/medical',
  gym: 'https://shivay-growth-studio-9yya.vercel.app/#/gym',
  restaurant: 'https://shivay-growth-studio-9yya.vercel.app/#/restaurant',
  clothingSaas: 'https://shivay-growth-studio-9yya.vercel.app/#/clothing-saas',
  widgetDemo: 'https://shivay-growth-studio-9yya.vercel.app/#/widget-demo',
  bakeflow: 'https://shivay-growth-studio-9yya.vercel.app/#/bakeflow',
};



