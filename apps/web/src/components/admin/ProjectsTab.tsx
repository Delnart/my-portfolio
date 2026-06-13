'use client';

import { useEffect, useState } from 'react';
import type { Localized, Project } from '@/lib/types';
import { api, uploadFile } from './api';
import { Btn, Field, Input, LocalizedField, Notice } from './ui';

const emptyLoc: Localized = { uk: '', en: '' };

const emptyProject: Omit<Project, 'id'> = {
  slug: '',
  title: { ...emptyLoc },
  summary: { ...emptyLoc },
  description: { ...emptyLoc },
  year: String(new Date().getFullYear()),
  tech: [],
  githubUrl: '',
  demoUrl: '',
  coverImage: '',
  images: [],
  featured: false,
  order: 0,
};

export default function ProjectsTab() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<(Omit<Project, 'id'> & { id?: number }) | null>(null);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const load = () =>
    api<Project[]>('/projects').then(setProjects).catch((e) => setStatus({ kind: 'err', text: String(e.message) }));

  useEffect(() => {
    void load();
  }, []);

  async function save() {
    if (!editing) return;
    setBusy(true);
    setStatus(null);
    try {
      const { id, ...payload } = editing;
      if (id) await api(`/projects/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
      else await api('/projects', { method: 'POST', body: JSON.stringify(payload) });
      await load();
      setEditing(null);
      setStatus({ kind: 'ok', text: 'Збережено ✔' });
    } catch (e) {
      setStatus({ kind: 'err', text: e instanceof Error ? e.message : 'Помилка' });
    } finally {
      setBusy(false);
    }
  }

  async function remove(p: Project) {
    if (!confirm(`Видалити проєкт «${p.slug}»?`)) return;
    try {
      await api(`/projects/${p.id}`, { method: 'DELETE' });
      await load();
    } catch (e) {
      setStatus({ kind: 'err', text: e instanceof Error ? e.message : 'Помилка' });
    }
  }

  async function upload(e: React.ChangeEvent<HTMLInputElement>, target: 'cover' | 'gallery') {
    const files = e.target.files;
    if (!files?.length || !editing) return;
    setBusy(true);
    setStatus(null);
    try {
      const urls: string[] = [];
      for (const f of Array.from(files)) urls.push(await uploadFile(f));
      if (target === 'cover') setEditing({ ...editing, coverImage: urls[0] });
      else setEditing({ ...editing, images: [...editing.images, ...urls] });
    } catch (err) {
      setStatus({ kind: 'err', text: err instanceof Error ? err.message : 'Помилка завантаження' });
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  }

  if (editing) {
    const set = (patch: Partial<typeof editing>) => setEditing({ ...editing, ...patch });
    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">{editing.id ? `Редагування: ${editing.slug}` : 'Новий проєкт'}</h2>
          <Btn variant="ghost" onClick={() => setEditing(null)}>
            ← Назад
          </Btn>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <Field label="Slug (URL)">
            <Input
              value={editing.slug}
              placeholder="my-project"
              onChange={(e) => set({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
            />
          </Field>
          <Field label="Рік">
            <Input value={editing.year} placeholder="2025" onChange={(e) => set({ year: e.target.value })} />
          </Field>
          <Field label="Порядок">
            <Input type="number" value={editing.order} onChange={(e) => set({ order: Number(e.target.value) })} />
          </Field>
          <label className="flex items-end gap-2 pb-2">
            <input
              type="checkbox"
              checked={editing.featured}
              onChange={(e) => set({ featured: e.target.checked })}
              className="h-4 w-4 accent-[#f2f2f0]"
            />
            <span className="font-mono text-xs uppercase tracking-[0.06em] text-muted">Топ</span>
          </label>
        </div>

        <LocalizedField label="Назва" value={editing.title} onChange={(v) => set({ title: v })} />
        <LocalizedField label="Короткий опис (картка)" multiline rows={2} value={editing.summary} onChange={(v) => set({ summary: v })} />
        <LocalizedField label="Повний опис (сторінка проєкту)" multiline rows={7} value={editing.description} onChange={(v) => set({ description: v })} />

        <Field label="Технології (через кому)">
          <Input
            value={editing.tech.join(', ')}
            placeholder="TypeScript, NestJS, Docker"
            onChange={(e) => set({ tech: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="GitHub URL">
            <Input value={editing.githubUrl} onChange={(e) => set({ githubUrl: e.target.value })} />
          </Field>
          <Field label="Demo URL">
            <Input value={editing.demoUrl} onChange={(e) => set({ demoUrl: e.target.value })} />
          </Field>
        </div>

        <div className="card flex flex-col gap-3 p-4">
          <span className="text-xs font-semibold uppercase text-muted">Обкладинка</span>
          {editing.coverImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={editing.coverImage} alt="" className="max-h-40 w-full rounded-lg object-cover" />
          )}
          <div className="flex items-center gap-3">
            <input type="file" accept="image/*" onChange={(e) => upload(e, 'cover')} className="text-sm text-muted" />
            {editing.coverImage && (
              <Btn variant="danger" onClick={() => set({ coverImage: '' })}>
                Прибрати
              </Btn>
            )}
          </div>

          <span className="mt-2 text-xs font-semibold uppercase text-muted">Галерея</span>
          {editing.images.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {editing.images.map((src) => (
                <div key={src} className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-20 w-full rounded-lg object-cover" />
                  <button
                    onClick={() => set({ images: editing.images.filter((i) => i !== src) })}
                    className="absolute right-1 top-1 rounded bg-black/70 px-1.5 text-xs text-red-400"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
          <input type="file" accept="image/*" multiple onChange={(e) => upload(e, 'gallery')} className="text-sm text-muted" />
        </div>

        <div className="flex items-center gap-3">
          <Btn onClick={save} disabled={busy}>
            {busy ? 'Зберігаю…' : 'Зберегти'}
          </Btn>
          {status && <Notice {...status} />}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <Btn onClick={() => setEditing({ ...emptyProject, order: projects.length + 1 })}>+ Новий проєкт</Btn>
      {status && <Notice {...status} />}
      {projects.map((p) => (
        <div key={p.id} className="card flex items-center gap-3 p-4">
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">
              {p.featured && <span className="mr-1.5 text-warn">★</span>}
              {p.title.uk || p.slug}
            </p>
            <p className="truncate font-mono text-xs text-dim">
              /{p.slug}
              {p.year ? ` · ${p.year}` : ''} · {p.tech.join(', ')}
            </p>
          </div>
          <Btn variant="ghost" onClick={() => setEditing({ ...p })}>
            Редагувати
          </Btn>
          <Btn variant="danger" onClick={() => remove(p)}>
            ✕
          </Btn>
        </div>
      ))}
      {projects.length === 0 && (
        <p className="text-center font-mono text-[13px] text-dim">поки немає проєктів</p>
      )}
    </div>
  );
}
