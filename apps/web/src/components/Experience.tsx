'use client';

import { motion } from 'framer-motion';
import type { Dict } from '@/lib/i18n';
import type { Experience as ExperienceItem, Locale } from '@/lib/types';
import { loc } from '@/lib/types';

export default function Experience({
  items,
  locale,
  dict,
}: {
  items: ExperienceItem[];
  locale: Locale;
  dict: Dict;
}) {
  return (
    <ol className="relative ml-1 border-l border-line">
      {items.map((item, i) => (
        <motion.li
          key={item.id}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="relative pb-12 pl-8 last:pb-0"
        >
          <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] bg-fg" />
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <span className="border border-line-strong px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              {item.kind === 'work' ? dict.experience.work : dict.experience.education}
            </span>
            <span className="font-mono text-xs text-dim">{item.period}</span>
          </div>
          <h3 className="text-xl font-semibold tracking-[-0.01em] md:text-2xl">
            {loc(item.title, locale)}
          </h3>
          <p className="mb-2 mt-0.5 font-mono text-[13px] text-muted">{loc(item.organization, locale)}</p>
          <p className="max-w-2xl text-sm leading-relaxed text-muted">
            {loc(item.description, locale)}
          </p>
        </motion.li>
      ))}
    </ol>
  );
}
