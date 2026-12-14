import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Trash2,
} from 'lucide-react';
import { buildWhatsAppUrl, Language, STUDIO_IMAGES } from '../data/studioData';

interface FoodMenuItem {
  id: string;
  name: string;
  nameHi: string;
  price: number;
  veg: boolean;
  desc: string;
  descHi: string;
  emoji: string;
  gradient: string;
}

interface Restaurant {
  id: string;
  name: string;
  category: 'Indian' | 'Pizza' | 'Burger' | 'Chinese' | 'Dessert';
  rating: string;
  time: string;
  cost: string;
  address: string;
  image?: string;
  emoji: string;
  gradient: string;
  menu: FoodMenuItem[];
}

interface CartItem {
  id: string;
  name: string;
  nameHi: string;
  price: number;
  qty: number;
  restaurantId: string;
  restaurantName: string;
}

type FoodCostaScreen = 'restaurants' | 'menu' | 'cart' | 'checkout' | 'success';

const CATEGORIES: Array<{ id: 'All' | Restaurant['category']; labelEn: string; labelHi: string }> = [
  { id: 'All', labelEn: 'All', labelHi: 'सभी' },
  { id: 'Indian', labelEn: 'Indian', labelHi: 'इंडियन' },
  { id: 'Pizza', labelEn: 'Pizza', labelHi: 'पिज़्ज़ा' },
  { id: 'Burger', labelEn: 'Burger', labelHi: 'बर्गर' },
  { id: 'Chinese', labelEn: 'Chinese', labelHi: 'चाइनीज़' },
  { id: 'Dessert', labelEn: 'Dessert', labelHi: 'मिठाई व केक' },
];

const RESTAURANTS: Restaurant[] = [
  {
    id: 'shivay-kitchen',
    name: 'Shivay Kitchen',
    category: 'Indian',
    rating: '4.7',
    time: '25-30 min',
    cost: '₹150 for one',
    address: 'Station Road, Kashipur',
    image: STUDIO_IMAGES.food,
    emoji: '🍛',
    gradient: 'from-orange-600 to-amber-800',
    menu: [
      {
        id: 'sk1',
        name: 'Paneer Butter Masala',
        nameHi: 'पनीर बटर मसाला',
        price: 220,
        veg: true,
        desc: 'Rich creamy tomato gravy with fresh paneer cubes',
        descHi: 'ताज़े पनीर के साथ रिच क्रीमी टमाटर ग्रेवी',
        emoji: '🥘',
        gradient: 'from-orange-500 to-red-700',
      },
      {
        id: 'sk2',
        name: 'Dal Makhani',
        nameHi: 'दाल मखनी',
        price: 180,
        veg: true,
        desc: 'Slow-cooked black lentils topped with white butter',
        descHi: 'धीमी आंच पर पकी मक्खन वाली दाल मखनी',
        emoji: '🍲',
        gradient: 'from-amber-600 to-orange-800',
      },
      {
        id: 'sk3',
        name: 'Butter Naan (2 Pcs)',
        nameHi: 'बटर नान (2 पीस)',
        price: 60,
        veg: true,
        desc: 'Tandoor-baked soft naan brushed with butter',
        descHi: 'तंदूर से गरमा-गरम मक्खन लगे नान',
        emoji: '🫓',
        gradient: 'from-amber-500 to-yellow-700',
      },
      {
        id: 'sk4',
        name: 'Veg Dum Biryani',
        nameHi: 'वेज दम बिरयानी',
        price: 190,
        veg: true,
        desc: 'Aromatic basmati biryani served with boondi raita',
        descHi: 'बूंदी रायता के साथ खुशबूदार बासमती बिरयानी',
        emoji: '🍚',
        gradient: 'from-orange-600 to-amber-900',
      },
      {
        id: 'sk5',
        name: 'Special Veg Thali',
        nameHi: 'स्पेशल वेज थाली',
        price: 240,
        veg: true,
        desc: 'Paneer, dal, mix veg, 3 butter rotis, pulao & sweet',
        descHi: 'पनीर, दाल, मिक्स वेज, 3 रोटी, पुलाव व स्वीट',
        emoji: '🍽️',
        gradient: 'from-yellow-600 to-orange-700',
      },
    ],
  },
  {
    id: 'pizza-palace',
    name: 'Pizza Palace',
    category: 'Pizza',
    rating: '4.5',
    time: '30-35 min',
    cost: '₹200 for one',
    address: 'Cheema Chauraha, Kashipur',
    emoji: '🍕',
    gradient: 'from-red-600 to-rose-900',
    menu: [
      {
        id: 'pp1',
        name: 'Margherita Pizza (Med)',
        nameHi: 'मार्गरिटा पिज़्ज़ा (मीडियम)',
        price: 199,
        veg: true,
        desc: 'Classic 100% mozzarella cheese & fresh basil sauce',
        descHi: '100% मोज़रेला चीज़ और फ्रेश बेसिल सॉस',
        emoji: '🍕',
        gradient: 'from-red-500 to-red-800',
      },
      {
        id: 'pp2',
        name: 'Farmhouse Special Pizza',
        nameHi: 'फ़ार्महाउस स्पेशल पिज़्ज़ा',
        price: 289,
        veg: true,
        desc: 'Loaded with capsicum, onion, sweet corn & olives',
        descHi: 'शिमला मिर्च, प्याज़, स्वीट कॉर्न और ऑलिव्स',
        emoji: '🫑',
        gradient: 'from-rose-600 to-red-900',
      },
      {
        id: 'pp3',
        name: 'Cheese Burst Paneer Pizza',
        nameHi: 'चीज़ बर्स्ट पनीर पिज़्ज़ा',
        price: 319,
        veg: true,
        desc: 'Liquid cheese crust with spiced tandoori paneer',
        descHi: 'लिक्विड चीज़ क्रस्ट व तंदूरी पनीर टॉपिंग',
        emoji: '🧀',
        gradient: 'from-amber-500 to-red-700',
      },
      {
        id: 'pp4',
        name: 'Stuffed Garlic Bread',
        nameHi: 'स्टफ़्ड गार्लिक ब्रेड',
        price: 129,
        veg: true,
        desc: 'Warm oven-baked garlic bread with cheesy dip',
        descHi: 'गरमा-गरम गार्लिक ब्रेड व चीज़ी डिप',
        emoji: '🥖',
        gradient: 'from-amber-600 to-amber-900',
      },
    ],
  },
  {
    id: 'burger-junction',
    name: 'Burger Junction',
    category: 'Burger',
    rating: '4.4',
    time: '20-25 min',
    cost: '₹120 for one',
    address: 'Bazpur Road, Kashipur',
    emoji: '🍔',
    gradient: 'from-amber-600 to-orange-900',
    menu: [
      {
        id: 'bj1',
        name: 'Classic Crispy Veg Burger',
        nameHi: 'क्लासिक क्रिस्पी वेज बर्गर',
        price: 89,
        veg: true,
        desc: 'Crunchy herb patty, crisp lettuce & signature mayo',
        descHi: 'कुरकुरी पैटी, सलाद और स्पेशल मेयो सॉस',
        emoji: '🍔',
        gradient: 'from-amber-500 to-orange-700',
      },
      {
        id: 'bj2',
        name: 'Double Cheese Melt Burger',
        nameHi: 'डबल चीज़ मेल्ट बर्गर',
        price: 139,
        veg: true,
        desc: 'Twin herb patties with double cheddar cheese slices',
        descHi: 'डबल पैटी और डबल चेडर चीज़ स्लाइस',
        emoji: '🧀',
        gradient: 'from-orange-500 to-amber-800',
      },
      {
        id: 'bj3',
        name: 'Peri Peri Salted Fries',
        nameHi: 'पेरी-पेरी क्रिस्पी फ्राइज़',
        price: 99,
        veg: true,
        desc: 'Crispy golden fries tossed in tangy peri peri spice',
        descHi: 'चटपटे पेरी-पेरी मसाले वाले फ्रेंच फ्राइज़',
        emoji: '🍟',
        gradient: 'from-yellow-500 to-amber-700',
      },
      {
        id: 'bj4',
        name: 'Thick Cold Coffee Shake',
        nameHi: 'थिक कोल्ड कॉफ़ी शेक',
        price: 119,
        veg: true,
        desc: 'Chilled espresso blend with whipped ice cream',
        descHi: 'आइसक्रीम के साथ ठंडी क्रीमी कोल्ड कॉफ़ी',
        emoji: '🥤',
        gradient: 'from-stone-600 to-stone-900',
      },
    ],
  },
  {
    id: 'china-town',
    name: 'China Town',
    category: 'Chinese',
    rating: '4.6',
    time: '25-30 min',
    cost: '₹160 for one',
    address: 'Ramnagar Road, Kashipur',
    emoji: '🥡',
    gradient: 'from-rose-700 to-stone-900',
    menu: [
      {
        id: 'ct1',
        name: 'Veg Hakka Noodles',
        nameHi: 'वेज हक्का नूडल्स',
        price: 149,
        veg: true,
        desc: 'Wok-tossed noodles with crunchy cabbage & peppers',
        descHi: 'ताज़ी सब्ज़ियों के साथ वॉक-टॉस्ड हक्का नूडल्स',
        emoji: '🍜',
        gradient: 'from-red-600 to-stone-900',
      },
      {
        id: 'ct2',
        name: 'Veg Manchurian Gravy',
        nameHi: 'वेज मंचूरियन ग्रेवी',
        price: 169,
        veg: true,
        desc: 'Soft veg dumplings in spicy soy-garlic sauce',
        descHi: 'चटपटी सोया-गार्लिक ग्रेवी में मंचूरियन बॉल्स',
        emoji: '🥢',
        gradient: 'from-red-700 to-rose-950',
      },
      {
        id: 'ct3',
        name: 'Crispy Chilli Paneer',
        nameHi: 'क्रिस्पी चिली पनीर',
        price: 199,
        veg: true,
        desc: 'Golden paneer cubes tossed with chillies & spring onion',
        descHi: 'शिमला मिर्च व स्प्रिंग अनियन के साथ चिली पनीर',
        emoji: '🌶️',
        gradient: 'from-orange-700 to-red-900',
      },
      {
        id: 'ct4',
        name: 'Crispy Veg Spring Rolls',
        nameHi: 'क्रिस्पी वेज स्प्रिंग रोल्स',
        price: 119,
        veg: true,
        desc: '6 crunchy rolls served with hot schezwan chutney',
        descHi: 'शेज़वान चटनी के साथ 6 कुरकुरे स्प्रिंग रोल्स',
        emoji: '🥟',
        gradient: 'from-amber-600 to-red-900',
      },
    ],
  },
  {
    id: 'sweet-treats',
    name: 'Sweet Treats',
    category: 'Dessert',
    rating: '4.8',
    time: '15-20 min',
    cost: '₹110 for one',
    address: 'Vaishali Colony, Kashipur',
    emoji: '🍰',
    gradient: 'from-pink-600 to-rose-900',
    menu: [
      {
        id: 'st1',
        name: 'Belgian Chocolate Pastry',
        nameHi: 'बेल्जियन चॉकलेट पेस्ट्री',
        price: 95,
        veg: true,
        desc: 'Moist dark chocolate sponge with rich ganache',
        descHi: 'डार्क चॉकलेट गनाश से सजी सॉफ्ट पेस्ट्री',
        emoji: '🍰',
        gradient: 'from-stone-700 to-rose-950',
      },
      {
        id: 'st2',
        name: 'Hot Gulab Jamun (4 Pcs)',
        nameHi: 'गरमा-गरम गुलाब जामुन (4 पीस)',
        price: 80,
        veg: true,
        desc: 'Warm khoya gulab jamuns soaked in saffron syrup',
        descHi: 'केसर चाशनी में डूबे नरम खोया गुलाब जामुन',
        emoji: '🍮',
        gradient: 'from-amber-600 to-orange-900',
      },
      {
        id: 'st3',
        name: 'Warm Choco Lava Cake',
        nameHi: 'वॉर्म चोको लावा केक',
        price: 109,
        veg: true,
        desc: 'Molten chocolate core served warm',
        descHi: 'पिघली हुई चॉकलेट वाला गरम लावा केक',
        emoji: '🧁',
        gradient: 'from-rose-700 to-stone-900',
      },
      {
        id: 'st4',
        name: 'Chilled Kesar Rasmalai',
        nameHi: 'ठंडी केसर रसमलाई',
        price: 120,
        veg: true,
        desc: '2 soft cottage cheese patties in pistachio milk',
        descHi: 'पिस्ता-केसर रबड़ी में 2 ताज़ी रसमलाई',
        emoji: '🍨',
        gradient: 'from-yellow-500 to-amber-700',
      },
    ],
  },
];

interface FoodCostaAppProps {
  language: Language;
}

export function FoodCostaApp({ language }: FoodCostaAppProps) {
  const [screen, setScreen] = useState<FoodCostaScreen>('restaurants');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | Restaurant['category']>('All');
  const [activeRestaurantId, setActiveRestaurantId] = useState<string>(RESTAURANTS[0].id);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [pendingSwitch, setPendingSwitch] = useState<{
    item: FoodMenuItem;
    restaurant: Restaurant;
  } | null>(null);
  const [failedRestImg, setFailedRestImg] = useState<Record<string, boolean>>({});

  // Checkout state
  const [orderType, setOrderType] = useState<'Delivery' | 'Pickup'>('Delivery');
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custAddress, setCustAddress] = useState('');
  const [custNotes, setCustNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [lastOrderSummary, setLastOrderSummary] = useState('');
  const [lastOrderId, setLastOrderId] = useState('');

  const activeRestaurant = useMemo(
    () => RESTAURANTS.find((r) => r.id === activeRestaurantId) ?? RESTAURANTS[0],
    [activeRestaurantId]
  );

  const filteredRestaurants = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RESTAURANTS.filter((r) => {
      const catOk = category === 'All' || r.category === category;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${r.name} ${r.category} ${r.menu.map((m) => `${m.name} ${m.nameHi}`).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [category, search]);

  const totalCount = useMemo(() => cart.reduce((s, c) => s + c.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((s, c) => s + c.price * c.qty, 0), [cart]);
  const deliveryFee = orderType === 'Delivery' && cart.length > 0 ? 30 : 0;
  const grandTotal = subtotal + deliveryFee;

  function openRestaurant(r: Restaurant) {
    setActiveRestaurantId(r.id);
    setPendingSwitch(null);
    setScreen('menu');
  }

  function addItem(item: FoodMenuItem, restaurant: Restaurant) {
    if (cart.length > 0 && cart[0].restaurantId !== restaurant.id) {
      setPendingSwitch({ item, restaurant });
      return;
    }

    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          nameHi: item.nameHi,
          price: item.price,
          qty: 1,
          restaurantId: restaurant.id,
          restaurantName: restaurant.name,
        },
      ];
    });
  }

  function confirmSwitchCart() {
    if (!pendingSwitch) return;
    const { item, restaurant } = pendingSwitch;
    setCart([
      {
        id: item.id,
        name: item.name,
        nameHi: item.nameHi,
        price: item.price,
        qty: 1,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
      },
    ]);
    setPendingSwitch(null);
  }

  function updateQty(itemId: string, delta: number) {
    setCart((prev) =>
      prev
        .map((c) => (c.id === itemId ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  }

  function handlePlaceOrder() {
    setFormError('');
    const cleanedPhone = custPhone.replace(/\D/g, '');
    if (!custName.trim()) {
      setFormError(language === 'hi' ? 'कृपया अपना नाम लिखें।' : 'Please enter your name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      setFormError(
        language === 'hi'
          ? 'कृपया सही 10-अंकों का मोबाइल नंबर लिखें।'
          : 'Please enter a valid 10-digit Indian mobile number.'
      );
      return;
    }
    if (orderType === 'Delivery' && custAddress.trim().length < 5) {
      setFormError(
        language === 'hi' ? 'कृपया पूरा डिलीवरी पता लिखें।' : 'Please enter your delivery address.'
      );
      return;
    }

    const orderId = `FC-${Math.floor(1000 + Math.random() * 9000)}`;
    const restName = cart[0]?.restaurantName ?? 'FoodCosta Kitchen';
    const itemLines = cart
      .map((c) => `• ${language === 'hi' ? c.nameHi : c.name} × ${c.qty} = ₹${c.price * c.qty}`)
      .join('\n');

    const summary =
      `🍔 *New FoodCosta Order (${orderId})*\n` +
      `🍽️ Restaurant: ${restName}\n` +
      `📦 Order Type: ${orderType}\n\n` +
      `${itemLines}\n\n` +
      `Subtotal: ₹${subtotal}\n` +
      (orderType === 'Delivery' ? `Delivery Fee: ₹30\n` : '') +
      `*Grand Total: ₹${grandTotal}*\n\n` +
      `👤 Customer: ${custName.trim()}\n` +
      `📞 Phone: ${cleanedPhone}\n` +
      (orderType === 'Delivery'
        ? `📍 Address: ${custAddress.trim()}\n`
        : '📍 Self Pickup from Kitchen\n') +
      (custNotes.trim() ? `📝 Note: ${custNotes.trim()}` : '');

    setLastOrderId(orderId);
    setLastOrderSummary(summary);
    setCart([]);
    setScreen('success');
  }

  return (
    <div className="space-y-4">
      {/* Top FoodCosta Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-orange-200 bg-orange-50/70 px-4 py-3 dark:border-orange-500/30 dark:bg-orange-950/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-extrabold text-[#ea580c] dark:text-orange-400">
              FoodCosta
            </span>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              · Kashipur Multi-Restaurant Hub
            </span>
          </div>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-neutral-600 dark:text-neutral-300">
            <MapPin className="h-3.5 w-3.5 text-[#ea580c]" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'काशीपुर, उत्तराखंड · 0% कमीशन ऑर्डरिंग'
                : 'Kashipur, Uttarakhand · 0% Commission Direct Ordering'}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="./foodcosta.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-orange-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#ea580c] hover:bg-orange-50 whitespace-nowrap dark:border-orange-500/40 dark:bg-neutral-900 dark:text-orange-300 dark:hover:bg-neutral-800"
          >
            <span>{language === 'hi' ? 'फुल पेज खोलें' : 'Standalone Page'}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setScreen('restaurants')}
            className="min-h-[36px] rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 hover:bg-neutral-100 whitespace-nowrap dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
          >
            {language === 'hi' ? 'रेस्टोरेंट' : 'Restaurants'}
          </button>

          <button
            type="button"
            onClick={() => setScreen('cart')}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-neutral-950 px-3 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 whitespace-nowrap dark:bg-orange-600 dark:hover:bg-orange-500"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-tabular">{totalCount}</span>
          </button>
        </div>
      </div>

      {/* Screen 1: Restaurants List */}
      {screen === 'restaurants' && (
        <div className="space-y-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                language === 'hi'
                  ? 'रेस्टोरेंट या डिश खोजें (जैसे: Paneer, Pizza, Noodles)...'
                  : 'Search restaurant or dish (e.g., Paneer, Pizza, Noodles)...'
              }
              className="min-h-[42px] w-full rounded-xl border border-neutral-300 bg-white pr-3.5 pl-10 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-[#ea580c] focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#ea580c] text-white'
                      : 'border border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'
                  }`}
                >
                  {language === 'hi' ? cat.labelHi : cat.labelEn}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {filteredRestaurants.map((r) => {
              const showPhoto = Boolean(r.image) && !failedRestImg[r.id];
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => openRestaurant(r)}
                  className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white text-left transition-all hover:border-orange-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="relative h-28 w-full overflow-hidden">
                    {showPhoto && r.image ? (
                      <img
                        src={r.image}
                        alt={r.name}
                        onError={() => setFailedRestImg((prev) => ({ ...prev, [r.id]: true }))}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${r.gradient} text-4xl text-white`}
                      >
                        <span aria-hidden="true">{r.emoji}</span>
                      </div>
                    )}
                    <div className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white shadow">
                      <Star className="h-3 w-3 fill-white" aria-hidden="true" />
                      <span>{r.rating}</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <div>
                      <h4 className="font-display text-base font-bold text-neutral-950 dark:text-white">
                        {r.name}
                      </h4>
                      <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                        {r.category} · {r.address}
                      </p>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-xs font-medium text-neutral-600 dark:text-neutral-300">
                      <span>{r.time}</span>
                      <span>{r.cost}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Screen 2: Restaurant Full Menu */}
      {screen === 'menu' && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setScreen('restaurants')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ea580c] hover:underline dark:text-orange-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{language === 'hi' ? 'सभी रेस्टोरेंट पर वापस जाएं' : 'Back to All Restaurants'}</span>
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900">
            <div>
              <h4 className="font-display text-lg font-bold text-neutral-950 dark:text-white">
                {activeRestaurant.name}
              </h4>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {activeRestaurant.category} · {activeRestaurant.address}
              </p>
            </div>
            <div className="text-right text-xs">
              <div className="font-bold text-emerald-600 dark:text-emerald-400">
                ★ {activeRestaurant.rating}
              </div>
              <div className="text-neutral-500 dark:text-neutral-400">
                {activeRestaurant.time} · {activeRestaurant.cost}
              </div>
            </div>
          </div>

          {pendingSwitch && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 dark:border-amber-600/40 dark:bg-amber-950/30 dark:text-amber-200">
              <span>
                {language === 'hi'
                  ? `कार्ट में पहले से ${cart[0]?.restaurantName} का सामान है। क्या नया कार्ट शुरू करें?`
                  : `Your cart already has items from ${cart[0]?.restaurantName}. Replace cart with ${pendingSwitch.restaurant.name}?`}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={confirmSwitchCart}
                  className="rounded-lg bg-[#ea580c] px-3 py-1.5 font-semibold text-white"
                >
                  {language === 'hi' ? 'हाँ, बदलें' : 'Yes, Replace'}
                </button>
                <button
                  type="button"
                  onClick={() => setPendingSwitch(null)}
                  className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 font-semibold text-neutral-800 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200"
                >
                  {language === 'hi' ? 'नहीं' : 'Cancel'}
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {activeRestaurant.menu.map((item) => {
              const inCart = cart.find((c) => c.id === item.id);
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${item.gradient} text-2xl text-white`}
                    aria-hidden="true"
                  >
                    {item.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      ● {item.veg ? 'VEG' : 'NON-VEG'}
                    </span>
                    <h5 className="mt-1 text-sm font-bold text-neutral-950 dark:text-white">
                      {language === 'hi' ? item.nameHi : item.name}
                    </h5>
                    <p className="mt-0.5 line-clamp-2 text-xs text-neutral-500 dark:text-neutral-400">
                      {language === 'hi' ? item.descHi : item.desc}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span className="font-tabular text-sm font-bold text-neutral-950 dark:text-white">
                        ₹{item.price}
                      </span>

                      {inCart ? (
                        <div className="inline-flex items-center gap-1 rounded-lg border border-orange-300 bg-orange-50 p-0.5 dark:border-orange-500/40 dark:bg-orange-950/30">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label={`Decrease ${item.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded text-[#ea580c] hover:bg-orange-100 dark:text-orange-300"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-tabular w-5 text-center text-xs font-bold text-neutral-950 dark:text-white">
                            {inCart.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            aria-label={`Increase ${item.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded bg-[#ea580c] text-white hover:bg-orange-600"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addItem(item, activeRestaurant)}
                          className="rounded-lg border border-[#ea580c] px-3 py-1 text-xs font-bold text-[#ea580c] hover:bg-[#ea580c] hover:text-white dark:border-orange-400 dark:text-orange-300 dark:hover:bg-orange-600 dark:hover:text-white"
                        >
                          + Add
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Screen 3: Cart View */}
      {screen === 'cart' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setScreen('restaurants')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ea580c] hover:underline dark:text-orange-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{language === 'hi' ? 'और डिश जोड़ें' : 'Add More Items'}</span>
            </button>
            {cart.length > 0 && (
              <button
                type="button"
                onClick={() => setCart([])}
                className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{language === 'hi' ? 'कार्ट खाली करें' : 'Clear Cart'}</span>
              </button>
            )}
          </div>

          {cart.length === 0 ? (
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-center dark:border-neutral-800 dark:bg-neutral-900">
              <p className="text-sm text-neutral-600 dark:text-neutral-300">
                {language === 'hi'
                  ? 'आपका FoodCosta कार्ट खाली है। ऑर्डर शुरू करने के लिए कोई रेस्टोरेंट चुनें।'
                  : 'Your FoodCosta cart is empty. Pick a restaurant to start adding dishes.'}
              </p>
              <button
                type="button"
                onClick={() => setScreen('restaurants')}
                className="mt-4 rounded-xl bg-[#ea580c] px-4 py-2 text-xs font-semibold text-white hover:bg-orange-600"
              >
                {language === 'hi' ? 'रेस्टोरेंट देखें' : 'Browse Restaurants'}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="px-4 py-2.5 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                  {cart[0].restaurantName}
                </div>
                {cart.map((c) => (
                  <div key={c.id} className="flex items-center justify-between gap-3 px-4 py-3">
                    <div>
                      <div className="text-sm font-semibold text-neutral-950 dark:text-white">
                        {language === 'hi' ? c.nameHi : c.name}
                      </div>
                      <div className="font-tabular text-xs text-neutral-500 dark:text-neutral-400">
                        ₹{c.price} × {c.qty}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center gap-1 rounded-lg border border-orange-300 bg-orange-50 p-0.5 dark:border-orange-500/40 dark:bg-orange-950/30">
                        <button
                          type="button"
                          onClick={() => updateQty(c.id, -1)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded text-[#ea580c]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-tabular w-5 text-center text-xs font-bold">
                          {c.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(c.id, 1)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded bg-[#ea580c] text-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-tabular w-14 text-right text-sm font-bold text-neutral-950 dark:text-white">
                        ₹{c.price * c.qty}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {language === 'hi' ? 'फूड सबटोटल' : 'Items Subtotal'}
                  </div>
                  <div className="font-tabular text-lg font-bold text-neutral-950 dark:text-white">
                    ₹{subtotal}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setScreen('checkout')}
                  className="rounded-xl bg-[#ea580c] px-5 py-2.5 text-xs font-semibold text-white hover:bg-orange-600"
                >
                  {language === 'hi' ? 'चेकआउट करें →' : 'Proceed to Checkout →'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Screen 4: Checkout Form */}
      {screen === 'checkout' && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setScreen('cart')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ea580c] hover:underline dark:text-orange-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{language === 'hi' ? 'कार्ट पर वापस जाएं' : 'Back to Cart'}</span>
          </button>

          <div className="space-y-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
            <div className="grid grid-cols-2 gap-2">
              {(['Delivery', 'Pickup'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setOrderType(type)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    orderType === type
                      ? 'border-[#ea580c] bg-orange-50 text-[#ea580c] dark:border-orange-400 dark:bg-orange-950/30 dark:text-orange-300'
                      : 'border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'
                  }`}
                >
                  {type === 'Delivery'
                    ? language === 'hi'
                      ? '🛵 होम डिलीवरी (+₹30)'
                      : '🛵 Home Delivery (+₹30)'
                    : language === 'hi'
                      ? '🏪 सेल्फ़ पिकअप (₹0)'
                      : '🏪 Self Pickup (₹0)'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  {language === 'hi' ? 'आपका नाम *' : 'Customer Name *'}
                </label>
                <input
                  type="text"
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder={language === 'hi' ? 'जैसे: रोहित शर्मा' : 'e.g. Rohit Sharma'}
                  className="min-h-[40px] w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  {language === 'hi' ? '10-अंकों का मोबाइल नंबर *' : '10-digit WhatsApp Number *'}
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  value={custPhone}
                  onChange={(e) => setCustPhone(e.target.value)}
                  placeholder="9876543210"
                  className="min-h-[40px] w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                />
              </div>
            </div>

            {orderType === 'Delivery' && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  {language === 'hi' ? 'पूरा डिलीवरी पता *' : 'Kashipur Delivery Address *'}
                </label>
                <textarea
                  rows={2}
                  value={custAddress}
                  onChange={(e) => setCustAddress(e.target.value)}
                  placeholder={
                    language === 'hi'
                      ? 'मकान नं., मोहल्ला/कॉलोनी, लैंडमार्क...'
                      : 'House no., locality, landmark...'
                  }
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                />
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                {language === 'hi' ? 'विशेष निर्देश (वैकल्पिक)' : 'Cooking / Delivery Notes (Optional)'}
              </label>
              <input
                type="text"
                value={custNotes}
                onChange={(e) => setCustNotes(e.target.value)}
                placeholder={language === 'hi' ? 'जैसे: कम मसाला / गेट पर कॉल करें' : 'e.g. Less spicy'}
                className="min-h-[40px] w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
              />
            </div>

            {formError && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-800/50 dark:bg-red-950/30 dark:text-red-300">
                {formError}
              </p>
            )}

            <div className="space-y-1 border-t border-neutral-200 pt-3 text-xs dark:border-neutral-800">
              <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                <span>{language === 'hi' ? 'फूड सबटोटल' : 'Subtotal'}</span>
                <span className="font-tabular">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                <span>{language === 'hi' ? 'डिलीवरी शुल्क' : 'Delivery Fee'}</span>
                <span className="font-tabular">₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between pt-1 text-sm font-bold text-neutral-950 dark:text-white">
                <span>{language === 'hi' ? 'कुल देय राशि' : 'Grand Total'}</span>
                <span className="font-tabular">₹{grandTotal}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="w-full rounded-xl bg-[#ea580c] px-4 py-3 text-xs font-bold text-white hover:bg-orange-600"
            >
              {language === 'hi'
                ? 'ऑर्डर कन्फर्म करें और WhatsApp बिल तैयार करें →'
                : 'Confirm Order & Prepare WhatsApp Dispatch →'}
            </button>
          </div>
        </div>
      )}

      {/* Screen 5: Success View */}
      {screen === 'success' && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 text-center dark:border-emerald-800/60 dark:bg-emerald-950/30">
          <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600 dark:text-emerald-400" />
          <h4 className="mt-2 font-display text-lg font-bold text-emerald-950 dark:text-white">
            {language === 'hi'
              ? `ऑर्डर ${lastOrderId} तैयार है!`
              : `Order ${lastOrderId} Confirmed!`}
          </h4>
          <pre className="mt-3 rounded-xl border border-emerald-200 bg-white p-3 text-left font-sans text-xs whitespace-pre-wrap text-neutral-800 dark:border-emerald-800/60 dark:bg-neutral-900 dark:text-neutral-200">
            {lastOrderSummary}
          </pre>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            <a
              href={buildWhatsAppUrl(lastOrderSummary)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <span>{language === 'hi' ? 'WhatsApp पर ऑर्डर भेजें' : 'Send Order on WhatsApp'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setScreen('restaurants')}
              className="min-h-[40px] rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
            >
              {language === 'hi' ? 'और ऑर्डर करें' : 'Order Again'}
            </button>
          </div>
        </div>
      )}

      {/* Sticky mini cart bar while browsing menu */}
      {totalCount > 0 && (screen === 'restaurants' || screen === 'menu') && (
        <div className="flex items-center justify-between gap-3 rounded-xl bg-neutral-950 px-4 py-3 text-white dark:bg-orange-600">
          <div className="text-xs">
            <div className="font-tabular font-bold">
              {totalCount} {totalCount === 1 ? 'item' : 'items'} · ₹{subtotal}
            </div>
            <div className="text-neutral-300 dark:text-orange-100">{cart[0]?.restaurantName}</div>
          </div>
          <button
            type="button"
            onClick={() => setScreen('cart')}
            className="rounded-lg bg-[#ea580c] px-3.5 py-2 text-xs font-bold text-white hover:bg-orange-500 dark:bg-neutral-950 dark:hover:bg-neutral-800"
          >
            {language === 'hi' ? 'कार्ट देखें →' : 'View Cart →'}
          </button>
        </div>
      )}
    </div>
  );
}
