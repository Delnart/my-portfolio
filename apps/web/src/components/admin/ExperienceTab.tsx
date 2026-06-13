'use client';

import { useEffect, useState } from 'react';
import type { Experience, Localized } from '@/lib/types';
import { api } from './api';
import { Btn, Field, Input, LocalizedField, Notice } from './ui';

const emptyLoc: Localized = { uk: '', en: '' };

const emptyItem: Omit<Experience, 'id'> = {
  kind: 'work',
  title: { ...emptyLoc },
  organization: '',
  period: '',
  description: { ...emptyLoc },
  order: 0,
};

export default function ExperienceTab() {
  const [items, setItems] = useState<Experience[]>([]);
  const [editing, setEditing] = useState<(Omit<Experience, 'id'> & { id?: number }) | null>(null);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const load = () =>
    api<Experience[]>('/experience').then(setItems).catch((e) => setStatus({ kind: 'err', text: String(e.message) }));

  useEffect(() => {
    void load();
  }, []);

  async function save() {
    if (!editing) return;
    setBusy(true);
    setStatus(null);
    try {
      const { id, ...payload } = editing;
      if (id) await api(`/experience/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
      else await api('/experience', { method: 'POST', body: JSON.stringify(payload) });
      await load();
      setEditing(null);
      setStatus({ kind: 'ok', text: 'Збережено ✔' });
    } catch (e) {
      setStatus({ kind: 'err', text: e instanceof Error ? e.message : 'Помилка' });
    } finally {
      setBusy(false);
    }
  }

  if (editing) {
    const set = (patch: Partial<typeof editing>) => setEditing({ ...editing, ...patch });
    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">{editing.id ? 'Редагування' : 'Новий запис'}</h2>
          <Btn variant="ghost" onClick={() => setEditing(null)}>
            ← Назад
          </Btn>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Тип">
            <select
              value={editing.kind}
              onChange={(e) => set({ kind: e.target.value as Experience['kind'] })}
              className="field"
            >
              <option value="work">Робота</option>
              <option value="education">Освіта</option>
            </select>
          </Field>
          <Field label="Період (напр. 2024 — зараз)">
            <Input value={editing.period} onChange={(e) => set({ period: e.target.value })} />
          </Field>
          <Field label="Порядок">
            <Input type="number" value={editing.order} onChange={(e) => set({ order: Number(e.target.value) })} />
          </Field>
        </div>

        <LocalizedField label="Посада / назва" value={editing.title} onChange={(v) => set({ title: v })} />
        <Field label="Організація">
          <Input value={editing.organization} onChange={(e) => set({ organization: e.target.value })} />
        </Field>
        <LocalizedField label="Опис" multiline rows={4} value={editing.description} onChange={(v) => set({ description: v })} />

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
      <Btn onClick={() => setEditing({ ...emptyItem, order: items.length + 1 })}>+ Новий запис</Btn>
      {status && <Notice {...status} />}
      {items.map((item) => (
        <div key={item.id} className="card flex items-center gap-3 p-4">
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">
              <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.08em] text-dim">
                {item.kind === 'work' ? 'робота' : 'освіта'}
              </span>
              {item.title.uk}
            </p>
            <p className="truncate font-mono text-xs text-dim">
              {item.organization} · {item.period}
            </p>
          </div>
          <Btn variant="ghost" onClick={() => setEditing({ ...item })}>
            Редагувати
          </Btn>
          <Btn
            variant="danger"
            onClick={async () => {
              if (!confirm('Видалити запис?')) return;
              try {
                await api(`/experience/${item.id}`, { method: 'DELETE' });
                await load();
              } catch (e) {
                setStatus({ kind: 'err', text: e instanceof Error ? e.message : 'Помилка' });
              }
            }}
          >
            ✕
          </Btn>
        </div>
      ))}
      {items.length === 0 && (
        <p className="text-center font-mono text-[13px] text-dim">поки немає записів</p>
      )}
    </div>
  );
}
