import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLIENT_PITCH_GUIDES,
  Language,
} from '../data/studioData';

interface PitchGuideModalProps {
  open: boolean;
  language: Language;
  onClose: () => void;
  onOpenDemoById: (demoId: number) => void;
}

export function PitchGuideModal({
  open,
  language,
  onClose,
  onOpenDemoById,
}: PitchGuideModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pitch-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-neutral-200 bg-white shadow-2xl sm:rounded-2xl dark:border-neutral-800 dark:bg-[#111726]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-neutral-200 bg-neutral-50 px-5 py-4 sm:px-6 dark:border-neutral-800 dark:bg-[#0B101B]">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
            <div>
              <h2
                id="pitch-modal-title"
                className="font-display text-lg font-bold text-neutral-950 dark:text-white"
              >
                {language === 'hi'
                  ? 'बिज़नेस ग्रोथ व कन्वर्ज़न प्लेबुक'
                  : 'Indian Business Growth & Conversion Playbook'}
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Shivay Growth Studio · {language === 'hi' ? 'इंडस्ट्री रणनीति गाइड' : 'Industry Strategy Guide'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'hi' ? 'बंद करें' : 'Close guide'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
          {CLIENT_PITCH_GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5 dark:border-neutral-800 dark:bg-[#0B101B]"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1D4ED8] font-tabular dark:text-[#60A5FA]">
                <span>{guide.number}</span>
                <span aria-hidden="true">·</span>
                <span>{guide.highlightBenefit}</span>
              </div>

              <h3 className="mt-1.5 font-display text-base font-bold text-neutral-950 dark:text-white">
                {language === 'hi' ? guide.title : guide.titleEn}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-200">
                {language === 'hi' ? guide.pitchHindi : guide.pitchEnglish}
              </p>

              <p className="mt-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                {language === 'hi' ? guide.pitchEnglish : guide.pitchHindi}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'लाइव वेबसाइट + WhatsApp बॉट तैयार'
                      : 'Interactive Storefront + WhatsApp Bot Ready'}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenDemoById(guide.recommendedDemoId);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 dark:text-[#60A5FA]"
                >
                  <span>{language === 'hi' ? 'लाइव डेमो खोलें' : 'Launch Live Demo'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 bg-neutral-50 px-5 py-4 sm:px-6 dark:border-neutral-800 dark:bg-[#0B101B]">
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            {language === 'hi'
              ? 'अपने बिज़नेस के लिए कस्टम वेबसाइट व ऑटोमेशन सेटअप पाएं'
              : 'Get a custom website & WhatsApp automation setup for your brand'}
          </p>
          <a
            href={buildWhatsAppUrl(
              language === 'hi'
                ? 'नमस्ते Shivay Growth Studio! मैंने ग्रोथ प्लेबुक देखी और अपने बिज़नेस के लिए कस्टम वेबसाइट + WhatsApp ऑटोमेशन चाहता हूँ।'
                : 'Hello Shivay Growth Studio! I checked the Growth Playbook and want a custom Website + WhatsApp Automation setup.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
          >
            <span>{language === 'hi' ? 'WhatsApp पर बात करें' : 'Chat on WhatsApp'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
