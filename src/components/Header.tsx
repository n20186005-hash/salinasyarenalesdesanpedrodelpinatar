'use client';

import { useTranslations, useLocale } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import { useState, useEffect } from 'react';

export default function Header({ solid = false, locales }: { solid?: boolean; locales?: Locale[] }) {
  const t = useTranslations('header');
  const [scrolled, setScrolled] = useState(false);
  const opaque = solid || scrolled;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const locale = useLocale();
  const logoHref = `/${locale}`;

  // key: i18n 文案键；id: 对应区块的 DOM 锚点 id（两者命名规则不同，不可混用）
  const navItems = [
    { key: 'history', id: 'history' },
    { key: 'bestTime', id: 'best-time' },
    { key: 'birding', id: 'birding' },
    { key: 'facilities', id: 'facilities' },
    { key: 'gallery', id: 'gallery' },
    { key: 'reviews', id: 'reviews' },
    { key: 'map', id: 'map' },
  ] as const;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: opaque ? 'var(--bg-secondary)' : 'transparent',
        borderBottom: opaque ? '1px solid var(--border-color)' : 'none',
        backdropFilter: opaque ? 'blur(12px)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href={logoHref} className="font-display text-lg font-semibold tracking-tight" style={{ color: opaque ? 'var(--text-primary)' : '#fff' }}>
          {t('brand')}
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={`/${locale}#${item.id}`}
              className="text-sm font-medium transition-colors"
              style={{ color: opaque ? 'var(--text-secondary)' : 'rgba(255,255,255,0.85)' }}
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageToggle locales={locales} />
        </div>
      </div>
    </header>
  );
}
