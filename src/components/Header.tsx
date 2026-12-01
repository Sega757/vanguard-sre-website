import { useState } from 'react';
import { Github, Menu, Moon, Sun, X } from 'lucide-react';
import type { Language, Translations } from '../data/i18n';
import { REPO_URL } from '../data/repoData';

interface HeaderProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  t: Translations['nav'];
}

export function Header({ lang, onToggleLang, theme, onToggleTheme, t }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#architecture', label: t.architecture },
    { href: '#bridge', label: t.bridge },
    { href: '#core', label: t.core },
    { href: '#modes', label: t.modes },
    { href: '#quick-start', label: t.quickStart },
    { href: '#security', label: t.security },
    { href: '#contact', label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA]/90 dark:bg-[#09090B]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand lockup */}
        <a
          href="#top"
          className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 rounded-sm"
        >
          <span className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Vanguard SRE
          </span>
          <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700" aria-hidden="true">
            /
          </span>
          <span className="hidden sm:inline font-mono text-xs text-zinc-600 dark:text-zinc-400">
            Protocol v2.1
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* EN / RU Segmented Switch */}
          <div
            role="group"
            aria-label={t.switchLanguage}
            className="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-0.5"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 py-1 font-mono text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('ru')}
              aria-pressed={lang === 'ru'}
              className={`px-2 py-1 font-mono text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'ru'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              RU
            </button>
          </div>

          {/* Dark / Light Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={t.toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          {/* GitHub CTA */}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-zinc-900 dark:bg-zinc-100 px-3 py-1.5 text-xs font-medium text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
          >
            <Github className="h-3.5 w-3.5" />
            <span>{t.github}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#09090B] px-4 py-3">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-zinc-900 dark:bg-zinc-100 px-3 py-2 text-xs font-medium text-white dark:text-zinc-950"
            >
              <Github className="h-3.5 w-3.5" />
              <span>{t.github} · Sega757/Vanguard-SRE</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
