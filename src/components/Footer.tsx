import { Instagram, Youtube } from 'lucide-react';
import {
  GOOGLE_MAPS_SEARCH_URL,
  Language,
  STUDIO_EMAIL,
  STUDIO_INSTAGRAM,
  STUDIO_INSTAGRAM_HANDLE,
  STUDIO_LOCATION,
  STUDIO_LOCATION_HI,
  STUDIO_PHONE_DISPLAY,
  STUDIO_YOUTUBE,
  STUDIO_YOUTUBE_HANDLE,
  ThemeMode,
  WHATSAPP_BUSINESS,
} from '../data/studioData';

interface FooterProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
}

export function Footer({
  language,
  onChangeLanguage,
  theme,
  onChangeTheme,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-white pt-12 pb-24 text-neutral-700 md:pb-12 dark:border-neutral-800 dark:bg-[#070A12] dark:text-neutral-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="#home"
              className="font-display text-base font-bold tracking-tight text-neutral-950 dark:text-white"
            >
              Shivay Growth Studio
            </a>
            <p className="mt-3 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
              {language === 'hi'
                ? 'काशीपुर और उत्तराखंड के स्थानीय भारतीय बिज़नेस के लिए कस्टम वेबसाइट, लोकल SEO और WhatsApp ऑटोमेशन स्टूडियो।'
                : 'Digital marketing, custom web apps, and WhatsApp automation studio serving Indian local businesses in Kashipur, Uttarakhand.'}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={STUDIO_YOUTUBE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-neutral-700 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
              >
                <Youtube className="h-4 w-4 text-red-600 dark:text-red-500" aria-hidden="true" />
                <span>{STUDIO_YOUTUBE_HANDLE}</span>
              </a>
              <a
                href={STUDIO_INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-neutral-700 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
              >
                <Instagram className="h-4 w-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
                <span>{STUDIO_INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
              {language === 'hi' ? 'नेविगेशन' : 'Navigation'}
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-neutral-600 dark:text-neutral-400">
              <li>
                <a href="#about" className="hover:text-neutral-950 dark:hover:text-white">
                  {language === 'hi' ? 'हमारे बारे में' : 'About Studio'}
                </a>
              </li>
              <li>
                <a href="#studio3d" className="hover:text-neutral-950 dark:hover:text-white">
                  {language === 'hi' ? '3D सर्विस हब' : '3D Service Hub'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-neutral-950 dark:hover:text-white">
                  {language === 'hi' ? '9 डिजिटल सेवाएं' : '9 Digital Services'}
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-neutral-950 dark:hover:text-white">
                  {language === 'hi' ? 'इंडस्ट्री कार्य' : 'Sector Highlights'}
                </a>
              </li>
              <li>
                <a href="#automation" className="hover:text-neutral-950 dark:hover:text-white">
                  {language === 'hi' ? 'WhatsApp ऑटोमेशन' : 'WhatsApp Automation'}
                </a>
              </li>
              <li>
                <a
                  href="https://shivay-tyye.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-950 dark:hover:text-white"
                >
                  {language === 'hi' ? 'ऑटोमेशन पोर्टल (Netlify)' : 'Automation Portal'}
                </a>
              </li>
              <li>
                <a href="#demos" className="hover:text-neutral-950 dark:hover:text-white">
                  {language === 'hi' ? '19 लाइव डेमो' : '19 Live Demos'}
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-neutral-950 dark:hover:text-white">
                  {language === 'hi' ? 'कस्टम पैकेज व FAQ' : 'Packages & FAQ'}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
              {language === 'hi' ? 'संपर्क' : 'Contact'}
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-neutral-600 dark:text-neutral-400">
              <li>
                <a
                  href={`tel:+${WHATSAPP_BUSINESS}`}
                  className="font-tabular font-medium hover:text-neutral-950 dark:hover:text-white"
                >
                  {STUDIO_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="hover:text-neutral-950 dark:hover:text-white"
                >
                  {STUDIO_EMAIL}
                </a>
              </li>
              <li className="leading-relaxed">
                {language === 'hi' ? STUDIO_LOCATION_HI : STUDIO_LOCATION}
              </li>
              <li>
                <a
                  href={GOOGLE_MAPS_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
                >
                  {language === 'hi' ? 'Google Maps पर देखें' : 'View on Google Maps'}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
              {language === 'hi' ? 'भाषा व थीम' : 'Preferences'}
            </h4>
            <div className="mt-3 flex flex-col gap-3">
              <div className="inline-flex w-fit items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-900">
                <button
                  type="button"
                  onClick={() => onChangeLanguage('en')}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                    language === 'en'
                      ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                      : 'text-neutral-600 dark:text-neutral-400'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLanguage('hi')}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                    language === 'hi'
                      ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                      : 'text-neutral-600 dark:text-neutral-400'
                  }`}
                >
                  हिंदी
                </button>
              </div>

              <div className="inline-flex w-fit items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-900">
                <button
                  type="button"
                  onClick={() => onChangeTheme('light')}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                    theme === 'light'
                      ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                      : 'text-neutral-600 dark:text-neutral-400'
                  }`}
                >
                  {language === 'hi' ? 'लाइट' : 'Light'}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTheme('dark')}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                    theme === 'dark'
                      ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                      : 'text-neutral-600 dark:text-neutral-400'
                  }`}
                >
                  {language === 'hi' ? 'डार्क' : 'Dark'}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-6 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
          <p>
            © {year} Shivay Growth Studio.{' '}
            {language === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}
          </p>
          <p>
            {language === 'hi'
              ? 'काशीपुर, उधम सिंह नगर, उत्तराखंड (भारत)'
              : 'Kashipur, Udham Singh Nagar, Uttarakhand, India'}
          </p>
        </div>
      </div>
    </footer>
  );
}
