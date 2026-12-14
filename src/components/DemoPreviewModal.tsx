import { useEffect, useState } from 'react';
import { ArrowRight, Check, ExternalLink, MessageSquare, Minus, Plus, X } from 'lucide-react';
import { buildWhatsAppUrl, BusinessDemo, Language } from '../data/studioData';
import { FoodCostaApp } from './FoodCostaApp';

export type ModalPanelView = 'web' | 'whatsapp';

interface DemoPreviewModalProps {
  demo: BusinessDemo | null;
  initialPanel?: ModalPanelView;
  language: Language;
  onClose: () => void;
  onRequestSolution: (demoName: string) => void;
}

export function DemoPreviewModal({
  demo,
  initialPanel = 'web',
  language,
  onClose,
  onRequestSolution,
}: DemoPreviewModalProps) {
  const [panel, setPanel] = useState<ModalPanelView>(initialPanel);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedReply, setSelectedReply] = useState<string>('');
  const [orderSentNotice, setOrderSentNotice] = useState(false);

  useEffect(() => {
    setPanel(initialPanel);
    setQuantities({});
    setSelectedReply('');
    setOrderSentNotice(false);
  }, [demo, initialPanel]);

  useEffect(() => {
    if (!demo) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [demo, onClose]);

  if (!demo) return null;

  const selectedItems = demo.items.filter((item) => (quantities[item.id] ?? 0) > 0);
  const totalAmount = selectedItems.reduce(
    (sum, item) => sum + (item.numericPrice ?? 0) * (quantities[item.id] ?? 0),
    0
  );

  function updateQuantity(itemId: string, delta: number) {
    setOrderSentNotice(false);
    setQuantities((prev) => {
      const next = Math.max(0, (prev[itemId] ?? 0) + delta);
      return { ...prev, [itemId]: next };
    });
  }

  const cartSummary =
    selectedItems.length > 0
      ? selectedItems
          .map(
            (i) =>
              `• ${language === 'hi' ? i.titleHi : i.title} x${quantities[i.id]} (${i.priceLabel})`
          )
          .join('\n')
      : demo.items[0]
        ? `• ${language === 'hi' ? demo.items[0].titleHi : demo.items[0].title}`
        : '';

  const demoTitle = language === 'hi' ? demo.nameHi : demo.name;

  const whatsappPreviewUrl = buildWhatsAppUrl(
    language === 'hi'
      ? `नमस्ते Shivay Growth Studio! मैंने "${demo.nameHi}" का लाइव डेमो देखा और अपने बिज़नेस के लिए ऐसा ही सिस्टम बनवाना चाहता हूँ।\n\nचुने गए डेमो आइटम:\n${cartSummary}`
      : `Namaste Shivay Growth Studio! I tested the "${demo.name}" interactive demo and want a similar system for my Indian business.\n\nSelected preview items:\n${cartSummary}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-neutral-200 bg-white shadow-2xl sm:rounded-2xl dark:border-neutral-800 dark:bg-[#111726]">
        {/* Mobile bottom-sheet drag handle */}
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <div className="h-1.5 w-10 rounded-full bg-neutral-300 dark:bg-neutral-700" />
        </div>

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 px-5 py-4 sm:px-6 dark:border-neutral-800">
          <div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {language === 'hi' ? demo.categoryLabelHi : demo.categoryLabel} ·{' '}
              {language === 'hi' ? demo.locationHi : demo.location}
            </p>
            <h3
              id="demo-modal-title"
              className="mt-0.5 font-display text-xl font-bold text-neutral-950 dark:text-white"
            >
              {demoTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'hi' ? 'बंद करें' : 'Close demo preview'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 bg-neutral-50 px-5 py-2.5 sm:px-6 dark:border-neutral-800 dark:bg-neutral-900/60">
          <div className="inline-flex items-center gap-1 rounded-xl bg-neutral-200/70 p-1 dark:bg-neutral-800">
            <button
              type="button"
              onClick={() => setPanel('web')}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                panel === 'web'
                  ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-950 dark:text-white'
                  : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
              }`}
            >
              {language === 'hi' ? 'वेब स्टोरफ्रंट सिम्युलेटर' : 'Interactive Storefront'}
            </button>
            <button
              type="button"
              onClick={() => setPanel('whatsapp')}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                panel === 'whatsapp'
                  ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-950 dark:text-white'
                  : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{language === 'hi' ? 'WhatsApp बॉट फ़्लो' : 'WhatsApp Automation'}</span>
            </button>
          </div>

          {demo.standaloneUrl && (
            <a
              href={demo.standaloneUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 hover:bg-neutral-100 whitespace-nowrap dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              <span>{language === 'hi' ? 'फुल सिंगल-पेज HTML खोलें' : 'Open Single HTML Page'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {panel === 'web' ? (
            demo.id === 13 ? (
              <FoodCostaApp language={language} />
            ) : (
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-300">
                {language === 'hi' ? demo.taglineHi : demo.tagline}
              </p>

              <div className="mt-5 divide-y divide-neutral-200 rounded-xl border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
                {demo.items.map((item) => {
                  const qty = quantities[item.id] ?? 0;
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
                          {language === 'hi' ? item.titleHi : item.title}
                        </div>
                        <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                          {language === 'hi' ? item.subtitleHi : item.subtitle}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <span className="font-tabular text-sm font-semibold text-neutral-950 dark:text-white">
                          {item.priceLabel}
                        </span>

                        <div className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-50 p-1 dark:border-neutral-700 dark:bg-neutral-900">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label={`Decrease ${item.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded text-neutral-700 hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-800"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="font-tabular w-6 text-center text-xs font-semibold text-neutral-950 dark:text-white">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label={`Increase ${item.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#1D4ED8] text-white hover:bg-[#1E40AF] dark:bg-[#2563EB]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:flex-row sm:items-center dark:border-neutral-800 dark:bg-neutral-900">
                <div>
                  <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {language === 'hi' ? 'टेस्ट ऑर्डर सारांश' : 'Simulated Customer Selection'}
                  </div>
                  <div className="font-tabular mt-0.5 text-base font-semibold text-neutral-950 dark:text-white">
                    {selectedItems.length > 0
                      ? language === 'hi'
                        ? `${selectedItems.length} आइटम चुने गए${
                            totalAmount > 0 ? ` · ₹${totalAmount.toLocaleString('en-IN')}` : ''
                          }`
                        : `${selectedItems.length} item(s) selected${
                            totalAmount > 0 ? ` · ₹${totalAmount.toLocaleString('en-IN')}` : ''
                          }`
                      : language === 'hi'
                        ? 'टेस्ट करने के लिए ऊपर + बटन दबाएं'
                        : 'Use + above to simulate a customer order'}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOrderSentNotice(true)}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-100 whitespace-nowrap dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {language === 'hi' ? 'WhatsApp बिल प्रीव्यू देखें' : 'Preview WhatsApp Order'}
                  </span>
                </button>
              </div>

              {orderSentNotice && (
                <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-200">
                  <div className="font-semibold">
                    {language === 'hi'
                      ? 'WhatsApp ऑर्डर मैसेज तैयार है:'
                      : 'Formatted WhatsApp Dispatch Ready:'}
                  </div>
                  <pre className="mt-1 whitespace-pre-wrap font-sans">{cartSummary}</pre>
                </div>
              )}
            </div>
            )
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  {demoTitle} · {language === 'hi' ? 'ऑटोमेटेड स्वागत संदेश' : 'Automated Greeting'}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-800 dark:text-neutral-200">
                  {language === 'hi' ? demo.whatsappGreetingHi : demo.whatsappGreeting}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {demo.whatsappQuickReplies.map((reply) => {
                    const replyLabel = language === 'hi' ? reply.hi : reply.en;
                    return (
                      <button
                        key={reply.en}
                        type="button"
                        onClick={() => setSelectedReply(replyLabel)}
                        className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          selectedReply === replyLabel
                            ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#2563EB] dark:bg-[#2563EB]'
                            : 'border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700'
                        }`}
                      >
                        {replyLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedReply && (
                <div className="rounded-xl border border-[#1D4ED8]/30 bg-blue-50/60 p-4 text-sm text-neutral-900 dark:border-blue-500/30 dark:bg-blue-950/30 dark:text-neutral-100">
                  <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                    {language === 'hi'
                      ? `"${selectedReply}" पर बॉट का तुरंत जवाब:`
                      : `Instant Bot Response to "${selectedReply}":`}
                  </p>
                  <p className="mt-1.5 leading-relaxed">
                    {language === 'hi'
                      ? `नमस्ते! "${selectedReply}" की पूरी जानकारी, रेट लिस्ट और बुकिंग लिंक आपको भेज दी गई है। कृपया अपना नाम और समय शेयर करें।`
                      : `Namaste! We have sent complete details and pricing for "${selectedReply}". Reply with your preferred date or quantity to confirm with our desk.`}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 bg-neutral-50 px-5 py-4 sm:px-6 dark:border-neutral-800 dark:bg-neutral-900/60">
          <a
            href={whatsappPreviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-semibold text-neutral-700 underline-offset-4 hover:text-neutral-950 hover:underline dark:text-neutral-300 dark:hover:text-white"
          >
            <span>{language === 'hi' ? 'WhatsApp पर बात करें' : 'Discuss this demo on WhatsApp'}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestSolution(demoTitle);
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
          >
            <span>
              {language === 'hi'
                ? 'अपने बिज़नेस के लिए ऐसा सिस्टम बनवाएं'
                : 'Request Similar System'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
