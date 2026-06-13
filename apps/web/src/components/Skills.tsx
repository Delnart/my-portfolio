'use client';

import { motion } from 'framer-motion';
import type { Dict } from '@/lib/i18n';
import type { Skill } from '@/lib/types';

const CATEGORIES = ['languages', 'frameworks', 'tools'] as const;

const pad = (n: number) => String(n + 1).padStart(2, '0');

export default function Skills({ skills, dict }: { skills: Skill[]; dict: Dict }) {
  return (
    <div className="grid gap-12 md:grid-cols-3">
      {CATEGORIES.map((cat, i) => {
        const items = skills.filter((s) => s.category === cat);
        if (items.length === 0) return null;
        return (
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
          >
            <div className="mb-2 flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                {dict.skills[cat]}
              </span>
              <span className="font-mono text-[11px] text-dim">{pad(items.length - 1)}</span>
            </div>
            {items.map((s, j) => (
              <div
                key={s.id}
                className="flex items-baseline gap-3.5 border-b border-line py-3.5"
              >
                <span className="font-mono text-[11px] text-dim">{pad(j)}</span>
                <span className="text-xl font-medium text-soft">{s.name}</span>
              </div>
            ))}
          </motion.div>
        );
      })}
    </div>
  );
}
