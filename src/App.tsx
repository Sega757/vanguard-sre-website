import { useEffect, useState } from 'react';
import { TRANSLATIONS, type Language } from './data/i18n';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { BridgeSection } from './components/BridgeSection';
import { RepoExplorerSection } from './components/RepoExplorerSection';
import { ExecutionModesSection } from './components/ExecutionModesSection';
import { QuickStartSection } from './components/QuickStartSection';
import { SecuritySection, Footer } from './components/SecurityAndFooter';
import { ContactSection } from './components/ContactSection';
import { AiAssistant } from './components/AiAssistant';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [assistantOpen, setAssistantOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.lang = lang;
  }, [theme, lang]);

  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAFAFA] text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors duration-150">
      <Header
        lang={lang}
        onToggleLang={setLang}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        t={t.nav}
      />

      <main className="overflow-x-hidden">
        <HeroSection
          t={t.hero}
          onOpenAssistant={() => setAssistantOpen(true)}
        />
        <ArchitectureSection lang={lang} t={t.architecture} />
        <BridgeSection lang={lang} t={t.bridge} />
        <RepoExplorerSection lang={lang} t={t.core} />
        <ExecutionModesSection lang={lang} t={t.modes} />
        <QuickStartSection t={t.quickStart} />
        <SecuritySection t={t.security} />
        <ContactSection t={t.contact} />
      </main>

      <Footer t={t.security} />

      <AiAssistant
        lang={lang}
        t={t.assistant}
        isOpen={assistantOpen}
        onOpen={() => setAssistantOpen(true)}
        onClose={() => setAssistantOpen(false)}
      />
    </div>
  );
}
