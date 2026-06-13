'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dict } from '@/lib/i18n';
import type { Locale, SiteSettings } from '@/lib/types';
import { loc } from '@/lib/types';

const CMD = './contact.sh --list';
const pad = (n: number) => String(n + 1).padStart(2, '0');

function handleFromUrl(url: string): string {
  const clean = url.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  if (clean.startsWith('t.me/')) return '@' + clean.slice(5);
  return clean;
}

export default function Contact({
  settings,
  locale,
  dict,
  nick,
}: {
  settings: SiteSettings;
  locale: Locale;
  dict: Dict;
  nick: string;
}) {
  const [typed, setTyped] = useState('');
  const [step, setStep] = useState(0);
  const termRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const socials = [
    settings.github && { label: 'GitHub', handle: handleFromUrl(settings.github), url: settings.github },
    settings.telegram && { label: 'Telegram', handle: handleFromUrl(settings.telegram), url: settings.telegram },
    settings.linkedin && { label: 'LinkedIn', handle: handleFromUrl(settings.linkedin), url: settings.linkedin },
    settings.email && { label: 'Email', handle: settings.email, url: `mailto:${settings.email}` },
  ].filter(Boolean) as { label: string; handle: string; url: string }[];

  const totalSteps = 4 + socials.length;

  useEffect(() => {
    const el = termRef.current;
    if (!el) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const run = () => {
      let i = 0;
      const type = () => {
        i++;
        setTyped(CMD.slice(0, i));
        if (i < CMD.length) timers.push(setTimeout(type, 60));
        else timers.push(setTimeout(stepUp, 400));
      };
      const stepUp = () => {
        setStep((s) => {
          if (s < totalSteps) timers.push(setTimeout(stepUp, 170));
          return Math.min(s + 1, totalSteps);
        });
      };
      timers.push(setTimeout(type, 300));
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !started.current) {
          started.current = true;
          run();
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [totalSteps]);

  const tgHandle = settings.telegram ? handleFromUrl(settings.telegram) : '';
  const op = (visible: boolean) => ({ opacity: visible ? 1 : 0, transition: 'opacity 0.3s' });

  return (
    <div ref={termRef} className="max-w-[820px]">
      <div className="overflow-hidden rounded-[5px] border border-line-strong bg-panel shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-2 border-b border-line bg-[#131316] px-4 py-3">
          <span className="h-[11px] w-[11px] rounded-full bg-[#2e2e32]" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#2e2e32]" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#2e2e32]" />
          <span className="ml-auto font-mono text-xs text-dim">contact.sh — zsh</span>
        </div>

        <div className="px-7 py-7">
          <div className="font-mono text-sm text-soft">
            <span className="text-muted">{nick ? `${nick}@dev` : '~'}:~$</span> {typed}
            {step === 0 && <span className="cursor-block" />}
          </div>

          <div className="mt-2.5 font-mono text-[13px] text-dim" style={op(step >= 1)}>
            # {dict.contact.lead}
          </div>

          {tgHandle && (
            <a
              href={settings.telegram}
              target="_blank"
              rel="noreferrer"
              style={op(step >= 2)}
              className="my-5 inline-block break-all border-b-2 border-white/20 pb-1 text-[clamp(30px,4.5vw,58px)] font-bold tracking-[-0.025em] text-fg transition-colors hover:border-fg"
            >
              {tgHandle} ↗
            </a>
          )}

          <div>
            {socials.map((s, i) => (
              <a
                key={s.label}
                href={s.url}
                target={s.url.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                style={op(step >= 3 + i)}
                className="grid grid-cols-[36px_110px_1fr_20px] items-baseline gap-3.5 border-t border-line px-3 py-3.5 no-underline transition-colors hover:bg-[#16161a] md:grid-cols-[36px_130px_1fr_20px]"
              >
                <span className="font-mono text-xs text-dim">{pad(i)}</span>
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                  {s.label}
                </span>
                <span className="break-all text-[15px] font-medium text-fg md:text-[17px]">
                  {s.handle}
                </span>
                <span className="text-dim">↗</span>
              </a>
            ))}
          </div>

          {settings.location && (
            <div
              className="mt-5 border-t border-line pt-4 font-mono text-[13px] text-dim"
              style={op(step >= 3 + socials.length)}
            >
              # {loc(settings.location, locale)}
            </div>
          )}

          {settings.cvUrl && (
            <a
              href={settings.cvUrl}
              target="_blank"
              rel="noreferrer"
              style={op(step >= 3 + socials.length)}
              className="mt-3 inline-block font-mono text-[13px] text-muted underline-offset-4 hover:text-fg hover:underline"
            >
              $ wget cv.pdf — {dict.contact.cv}
            </a>
          )}

          <div
            className="mt-4 font-mono text-sm text-soft"
            style={op(step >= 4 + socials.length)}
          >
            <span className="text-muted">{nick ? `${nick}@dev` : '~'}:~$</span>{' '}
            <span className="cursor-block" />
          </div>
        </div>
      </div>
    </div>
  );
}
