import { Language } from '../data/studioData';

interface NavbarProps {
  language: Language;
  onBookAudit: () => void;
}

const NAV_LINKS: { href: string; en: string; hi: string }[] = [
  { href: '#studio3d', en: '3D Studio', hi: '3D स्टूडियो' },
  { href: '#automation', en: 'Automation', hi: 'ऑटोमेशन' },
  { href: '#services', en: 'Services', hi: 'सेवाएं' },
  { href: '#demos', en: 'Live Demos', hi: 'लाइव डेमो' },
  { href: '#contact', en: 'Contact', hi: 'संपर्क' },
];

export function Navbar({ language, onBookAudit }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-[#F8F9FC]/95 backdrop-blur-md dark:border-neutral-800 dark:bg-[#070A12]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 md:gap-8 md:py-3.5">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          className="font-display text-base font-bold tracking-tight text-neutral-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] sm:text-lg dark:text-white"
        >
          Shivay Growth Studio
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600 dark:text-neutral-300"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-150 hover:text-neutral-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] dark:hover:text-white"
            >
              {language === 'hi' ? item.hi : item.en}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onBookAudit}
            className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 sm:px-4 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
          >
            {language === 'hi' ? 'फ्री ग्रोथ ऑडिट' : 'Free Growth Audit'}
          </button>
        </div>
      </div>
    </header>
  );
}
