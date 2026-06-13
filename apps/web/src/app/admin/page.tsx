'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, clearToken, getToken, setToken } from '@/components/admin/api';
import ExperienceTab from '@/components/admin/ExperienceTab';
import MessagesTab from '@/components/admin/MessagesTab';
import ProjectsTab from '@/components/admin/ProjectsTab';
import SettingsTab from '@/components/admin/SettingsTab';
import SkillsTab from '@/components/admin/SkillsTab';

const TABS = [
  { id: 'settings', n: '01', label: 'Профіль' },
  { id: 'skills', n: '02', label: 'Стек' },
  { id: 'projects', n: '03', label: 'Проєкти' },
  { id: 'experience', n: '04', label: 'Досвід' },
  { id: 'messages', n: '05', label: 'Пошта' },
] as const;

type TabId = (typeof TABS)[number]['id'];
type AuthState = 'loading' | 'login' | 'ready';

export default function AdminPage() {
  const [auth, setAuth] = useState<AuthState>('loading');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<TabId>('settings');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (getToken()) {
        try {
          await api('/auth/me');
          if (!cancelled) setAuth('ready');
          return;
        } catch {
          // ignore
        }
      }
      if (!cancelled) setAuth('login');
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = (e.currentTarget.elements.namedItem('pw') as HTMLInputElement).value;
    setBusy(true);
    setError('');
    try {
      const { token } = await api<{ token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ password }),
      });
      setToken(token);
      setAuth('ready');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Невірний пароль');
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    clearToken();
    setAuth('login');
  }

  if (auth === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center font-mono text-[13px] text-dim">
        завантаження…
      </div>
    );
  }

  if (auth === 'login') {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <form
          onSubmit={login}
          className="w-full max-w-[380px] rounded-[3px] border border-line-strong bg-surface p-9"
        >
          <div className="mb-1.5 font-mono text-[13px] text-muted">admin v1.0</div>
          <h1 className="mb-7 text-[26px] font-bold tracking-[-0.01em]">Вхід в адмінку</h1>

          <label className="field-label" htmlFor="pw">
            Пароль
          </label>
          <input
            id="pw"
            name="pw"
            type="password"
            autoFocus
            placeholder="••••••"
            className="field !bg-bg px-3.5 py-3 text-sm"
          />
          {error && <div className="mt-2.5 font-mono text-xs text-danger">{error}</div>}

          <button type="submit" disabled={busy} className="btn-primary mt-5 w-full py-3.5">
            {busy ? '…' : 'Увійти'}
          </button>

          <Link
            href="/"
            className="mt-4 inline-block font-mono text-xs text-muted transition-colors hover:text-fg"
          >
            ← повернутись на сайт
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="sticky top-0 z-50 flex h-[60px] items-center justify-between gap-4 border-b border-line bg-bg/90 px-5 backdrop-blur-md md:px-7">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[13px] text-fg">admin</span>
          <Link
            href="/"
            className="font-mono text-xs text-muted transition-colors hover:text-fg"
          >
            ← сайт
          </Link>
        </div>
        <button onClick={logout} className="btn-ghost border-line-strong px-4 py-2 text-xs text-muted hover:text-fg">
          Вийти
        </button>
      </div>

      <div className="mx-auto max-w-[860px] px-5 pb-28 pt-8 md:px-7">
        <nav className="mb-9 flex flex-wrap gap-1.5">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-baseline gap-2 rounded-[2px] border px-3.5 py-2.5 font-mono text-xs uppercase tracking-[0.06em] transition-colors ${
                tab === t.id
                  ? 'border-fg bg-fg text-bg'
                  : 'border-line-strong text-muted hover:border-white/40 hover:text-fg'
              }`}
            >
              <span className={tab === t.id ? 'opacity-60' : 'text-dim'}>{t.n}</span>
              {t.label}
            </button>
          ))}
        </nav>

        {tab === 'settings' && <SettingsTab />}
        {tab === 'skills' && <SkillsTab />}
        {tab === 'projects' && <ProjectsTab />}
        {tab === 'experience' && <ExperienceTab />}
        {tab === 'messages' && <MessagesTab />}
      </div>
    </div>
  );
}
