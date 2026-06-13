'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Dict } from '@/lib/i18n';
import type { Locale, Project } from '@/lib/types';
import { loc } from '@/lib/types';

const pad = (n: number) => String(n + 1).padStart(2, '0');

function tiltMove(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transition = 'transform 0.08s linear';
  el.style.transform = `perspective(1100px) rotateX(${(-y * 3.5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
}

function tiltLeave(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  el.style.transition = 'transform 0.5s cubic-bezier(0.2, 0.6, 0.2, 1)';
  el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)';
}

export default function Projects({
  projects,
  locale,
  dict,
}: {
  projects: Project[];
  locale: Locale;
  dict: Dict;
}) {
  return (
    <div className="flex flex-col gap-8">
      {projects.map((p, i) => (
        <motion.article
          key={p.id}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <div
            onMouseMove={tiltMove}
            onMouseLeave={tiltLeave}
            className="card relative overflow-hidden px-8 pb-8 pt-9 will-change-transform"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-[34px] right-[10px] select-none text-[170px] font-bold leading-none"
              style={{ color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}
            >
              {pad(i)}
            </div>

            <div className="relative grid items-start gap-9 md:grid-cols-[minmax(0,1.6fr)_minmax(220px,1fr)]">
              <div className="flex min-w-0 flex-col gap-3.5">
                <span className="font-mono text-xs text-dim">
                  {pad(i)}
                  {p.year ? ` / ${p.year}` : ''}
                </span>

                <h3 className="text-[clamp(28px,3.4vw,44px)] font-semibold leading-tight tracking-[-0.015em]">
                  <Link
                    href={`/${locale}/projects/${p.slug}`}
                    className="transition-colors hover:text-soft"
                  >
                    {loc(p.title, locale)}
                  </Link>
                </h3>

                <p className="max-w-[540px] text-[15px] leading-[1.65] text-muted">
                  {loc(p.summary, locale)}
                </p>

                <div className="mt-auto flex flex-wrap gap-6 pt-3.5">
                  <Link
                    href={`/${locale}/projects/${p.slug}`}
                    className="border-b border-white/30 pb-[3px] font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-fg transition-colors hover:border-fg"
                  >
                    {dict.projects.view} →
                  </Link>
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="border-b border-white/20 pb-[3px] font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-muted transition-colors hover:border-fg hover:text-fg"
                    >
                      {dict.projects.github} ↗
                    </a>
                  )}
                  {p.demoUrl && (
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="border-b border-white/20 pb-[3px] font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-muted transition-colors hover:border-fg hover:text-fg"
                    >
                      {dict.projects.demo} ↗
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-col border-t border-line pt-4 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                <span className="pb-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-dim">
                  {dict.projects.stack}
                </span>
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="border-t border-line py-2.5 font-mono text-[13px] text-soft/90 first-of-type:border-t-0 md:first-of-type:border-t"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
