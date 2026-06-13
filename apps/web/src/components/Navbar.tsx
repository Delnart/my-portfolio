'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Dict } from '@/lib/i18n';
import type { Locale } from '@/lib/types';

const SECTION_IDS = ['skills', 'projects', 'experience', 'contact'] as const;

export default function Navbar({
  locale,
  dict,
  nick,
}: {
  locale: Locale;
  dict: Dict;
  nick: string;
}) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'skills', label: dict.nav.skills },
    { id: 'projects', label: dict.nav.projects },
    { id: 'experience', label: dict.nav.experience },
    { id: 'contact', label: dict.nav.contact },
  ];

  const setLocaleCookie = (l: Locale) => {
    document.cookie = `locale=${l}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
      <nav className="flex h-16 items-center justify-between px-8">
        <a
          href={`/${locale}`}
          className="font-mono text-[13px] text-muted transition-colors hover:text-fg"
        >
          {nick ? `${nick}@dev:~$` : '~$'}
        </a>

        <div className="flex items-center gap-7">
          <div className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={`/${locale}#${l.id}`}
                className={`font-mono text-xs uppercase tracking-[0.08em] transition-colors hover:text-fg ${
                  active === l.id ? 'text-fg' : 'text-muted'
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 rounded-[2px] border border-line-strong px-2.5 py-1.5">
            <Link
              href="/uk"
              onClick={() => setLocaleCookie('uk')}
              className={`font-mono text-[11px] ${locale === 'uk' ? 'text-fg' : 'text-dim hover:text-muted'}`}
            >
              UA
            </Link>
            <span className="font-mono text-[11px] text-dim">/</span>
            <Link
              href="/en"
              onClick={() => setLocaleCookie('en')}
              className={`font-mono text-[11px] ${locale === 'en' ? 'text-fg' : 'text-dim hover:text-muted'}`}
            >
              EN
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
