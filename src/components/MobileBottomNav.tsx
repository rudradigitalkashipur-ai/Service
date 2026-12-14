import { Bot, Box, Home, MessageSquare, Sparkles } from 'lucide-react';
import { Language } from '../data/studioData';

interface MobileBottomNavProps {
  language: Language;
  onBookAudit: () => void;
}

export function MobileBottomNav({ language, onBookAudit }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden dark:border-neutral-800 dark:bg-[#0A0F1D]/95"
    >
      <div className="grid h-14 grid-cols-5 items-center px-1">
        <a
          href="#home"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-neutral-600 hover:text-[#1D4ED8] dark:text-neutral-400 dark:hover:text-[#60A5FA]"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span className="text-[10px] font-semibold leading-none">
            {language === 'hi' ? 'होम' : 'Home'}
          </span>
        </a>

        <a
          href="#studio3d"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-neutral-600 hover:text-[#1D4ED8] dark:text-neutral-400 dark:hover:text-[#60A5FA]"
        >
          <Box className="h-4 w-4" aria-hidden="true" />
          <span className="text-[10px] font-semibold leading-none">
            {language === 'hi' ? '3D हब' : '3D Hub'}
          </span>
        </a>

        <a
          href="#automation"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-neutral-600 hover:text-[#1D4ED8] dark:text-neutral-400 dark:hover:text-[#60A5FA]"
        >
          <Bot className="h-4 w-4" aria-hidden="true" />
          <span className="text-[10px] font-semibold leading-none">
            {language === 'hi' ? 'ऑटोमेशन' : 'Automate'}
          </span>
        </a>

        <a
          href="#demos"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-neutral-600 hover:text-[#1D4ED8] dark:text-neutral-400 dark:hover:text-[#60A5FA]"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span className="text-[10px] font-semibold leading-none">
            {language === 'hi' ? 'डेमो' : 'Demos'}
          </span>
        </a>

        <button
          type="button"
          onClick={onBookAudit}
          className="mx-1 flex min-h-[40px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#1D4ED8] px-1 text-white shadow-sm dark:bg-[#2563EB]"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span className="text-[10px] font-semibold leading-none">
            {language === 'hi' ? 'ऑडिट' : 'Audit'}
          </span>
        </button>
      </div>
    </nav>
  );
}
