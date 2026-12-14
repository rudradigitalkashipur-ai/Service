/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  BUSINESS_DEMOS,
  BusinessDemo,
  Language,
  PricingPlan,
  ThemeMode,
} from './data/studioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Studio3DShowcase } from './components/Studio3DShowcase';
import { AutomationSuiteSection } from './components/AutomationSuiteSection';
import { ServicesAndProcess } from './components/ServicesAndProcess';
import { DemoShowcase } from './components/DemoShowcase';
import { AboutAndWorkSection } from './components/AboutAndWorkSection';
import { ProofAndPricing } from './components/ProofAndPricing';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DemoPreviewModal, ModalPanelView } from './components/DemoPreviewModal';
import { PitchGuideModal } from './components/PitchGuideModal';
import { MobileBottomNav } from './components/MobileBottomNav';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('sgs-theme-v2');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [activeDemo, setActiveDemo] = useState<BusinessDemo | null>(null);
  const [modalInitialPanel, setModalInitialPanel] = useState<ModalPanelView>('web');
  const [pitchGuideOpen, setPitchGuideOpen] = useState(false);
  const [requestedDemoName, setRequestedDemoName] = useState('');
  const [requestedService, setRequestedService] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('sgs-theme-v2', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  function scrollToContact() {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleOpenDemo(demo: BusinessDemo, panel: ModalPanelView = 'web') {
    setModalInitialPanel(panel);
    setActiveDemo(demo);
  }

  function handleOpenDemoById(demoId: number, panel: ModalPanelView = 'web') {
    const found = BUSINESS_DEMOS.find((d) => d.id === demoId) ?? BUSINESS_DEMOS[0];
    if (found) {
      handleOpenDemo(found, panel);
    }
  }

  function handleOpenWhatsappDemo() {
    const automationDemo =
      BUSINESS_DEMOS.find((d) => d.category === 'automation') ?? BUSINESS_DEMOS[0];
    if (automationDemo) {
      handleOpenDemo(automationDemo, 'whatsapp');
    }
  }

  function handleRequestSolution(demoName: string) {
    setRequestedDemoName(demoName);
    scrollToContact();
  }

  function handleRequestService(serviceLabel: string) {
    setRequestedService(serviceLabel);
    scrollToContact();
  }

  function handleSelectPlan(plan: PricingPlan) {
    setSelectedPlan(plan);
    scrollToContact();
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8F9FC] text-[#0F172A] transition-colors duration-200 dark:bg-[#070A12] dark:text-[#F8FAFC]">
      <Navbar language={language} onBookAudit={scrollToContact} />

      <main>
        <HeroSection
          language={language}
          onChangeLanguage={setLanguage}
          theme={theme}
          onChangeTheme={setTheme}
          onPrimaryAction={scrollToContact}
          onOpenWhatsappDemo={handleOpenWhatsappDemo}
          onOpenPitchGuide={() => setPitchGuideOpen(true)}
        />

        <Studio3DShowcase
          language={language}
          theme={theme}
          onSelectService={handleRequestService}
        />

        <AutomationSuiteSection
          language={language}
          onBookAutomation={handleRequestService}
        />

        <ServicesAndProcess
          language={language}
          onRequestService={handleRequestService}
        />

        <DemoShowcase
          language={language}
          onSelectDemo={(demo) => handleOpenDemo(demo, 'web')}
        />

        <AboutAndWorkSection
          language={language}
          onOpenPitchGuide={() => setPitchGuideOpen(true)}
          onOpenDemoById={(id) => handleOpenDemoById(id, 'web')}
          onRequestConsultation={scrollToContact}
        />

        <ProofAndPricing language={language} onSelectPlan={handleSelectPlan} />

        <ContactSection
          language={language}
          preselectedDemoName={requestedDemoName}
          preselectedPlan={selectedPlan}
          preselectedService={requestedService}
        />
      </main>

      <Footer
        language={language}
        onChangeLanguage={setLanguage}
        theme={theme}
        onChangeTheme={setTheme}
      />

      <MobileBottomNav language={language} onBookAudit={scrollToContact} />

      <DemoPreviewModal
        demo={activeDemo}
        initialPanel={modalInitialPanel}
        language={language}
        onClose={() => setActiveDemo(null)}
        onRequestSolution={handleRequestSolution}
      />

      <PitchGuideModal
        open={pitchGuideOpen}
        language={language}
        onClose={() => setPitchGuideOpen(false)}
        onOpenDemoById={(id) => handleOpenDemoById(id, 'web')}
      />
    </div>
  );
}
