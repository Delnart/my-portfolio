'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => router.replace('/'), 1600);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="outline-text-strong text-[96px] font-bold leading-none">404</p>
      <p className="text-lg text-muted">Сторінку не знайдено · Page not found</p>
      <p className="font-mono text-[13px] text-dim">
        $ cd ~ <span className="cursor-block" />
      </p>
    </div>
  );
}
