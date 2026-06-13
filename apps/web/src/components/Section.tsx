'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Section({
  id,
  index,
  title,
  note,
  numberSide = 'right',
  children,
}: {
  id: string;
  index: string;
  title: string;
  note?: string;
  numberSide?: 'left' | 'right';
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative z-[1] scroll-mt-16 overflow-hidden py-28 md:py-32">
      <ParallaxItem
        speed={0.35}
        className={`outline-text absolute -top-10 hidden text-[clamp(180px,24vw,360px)] font-bold leading-none sm:block ${
          numberSide === 'right' ? '-right-[3%]' : '-left-[4%]'
        }`}
      >
        {index}
      </ParallaxItem>

      <div className="relative mx-auto max-w-6xl px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.2, 0.6, 0.2, 1] }}
          className="mb-14 flex flex-wrap items-baseline justify-between gap-4 border-t border-line pt-6"
        >
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-[15px] font-semibold text-muted">{index}</span>
            <h2 className="text-[clamp(34px,4vw,54px)] font-bold tracking-[-0.02em]">{title}</h2>
          </div>
          {note && <span className="font-mono text-xs text-dim">{note}</span>}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.2, 0.6, 0.2, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

export function ParallaxItem({
  speed = 0.25,
  className,
  children,
}: {
  speed?: number;
  className?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [speed * -120, speed * 120]);

  return (
    <motion.div ref={ref} style={{ y }} className={className} aria-hidden>
      {children}
    </motion.div>
  );
}
