'use client';

import { useEffect, useState } from 'react';
import type { Localized, SiteSettings, Stat } from '@/lib/types';
import { api } from './api';
import { Btn, Field, Input, LocalizedField, Notice, SectionHead } from './ui';

const emptyLoc: Localized = { uk: '', en: '' };

export default function SettingsTab() {
  const [data, setData] = useState<SiteSettings | null>(null);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api<SiteSettings>('/settings')
      .then((s) =>
        setData({
          ...s,
          name:
            s.name && typeof s.name === 'object'
              ? s.name
              : { uk: String(s.name ?? ''), en: String(s.name ?? '') },
          role: s.role ?? { ...emptyLoc },
          location: s.location ?? { ...emptyLoc },
          badges: Array.isArray(s.badges) ? s.badges : [],
          stats: Array.isArray(s.stats) ? s.stats : [],
        }),
      )
      .catch((e) => setStatus({ kind: 'err', text: String(e.message) }));
  }, []);

  if (!data) return <p className="font-mono text-[13px] text-dim">завантаження…</p>;

  const set = (patch: Partial<SiteSettings>) => setData({ ...data, ...patch });

  const setBadge = (i: number, v: Localized) =>
    set({ badges: data.badges.map((b, j) => (j === i ? v : b)) });
  const setStat = (i: number, v: Stat) =>
    set({ stats: data.stats.map((s, j) => (j === i ? v : s)) });

  async function save() {
    if (!data) return;
    setSaving(true);
    setStatus(null);
    try {
      const { id: _id, ...payload } = data;
      await api('/settings', { method: 'PATCH', body: JSON.stringify(payload) });
      setStatus({ kind: 'ok', text: 'Збережено ✓' });
    } catch (e) {
      setStatus({ kind: 'err', text: e instanceof Error ? e.message : 'Помилка' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <SectionHead n="01" title="Загальне" />
      <LocalizedField label="Ім'я (заголовок у hero)" value={data.name} onChange={(v) => set({ name: v })} />
      <Field label="Нікнейм">
        <Input value={data.nick} onChange={(e) => set({ nick: e.target.value })} />
      </Field>
      <LocalizedField
        label="Роль (друкується в hero)"
        value={data.role ?? emptyLoc}
        onChange={(v) => set({ role: v })}
      />
      <LocalizedField
        label="Опис у hero"
        multiline
        rows={2}
        value={data.tagline}
        onChange={(v) => set({ tagline: v })}
      />
      <LocalizedField
        label="Про мене"
        multiline
        rows={6}
        value={data.about}
        onChange={(v) => set({ about: v })}
      />

      <div className="mt-4 flex items-center justify-between">
        <span className="field-label !mb-0">Бейджі під описом</span>
        <Btn variant="ghost" onClick={() => set({ badges: [...data.badges, { ...emptyLoc }] })}>
          + бейдж
        </Btn>
      </div>
      <div className="flex flex-col gap-2.5">
        {data.badges.map((b, i) => (
          <div key={i} className="grid grid-cols-[1fr_1fr_38px] items-center gap-2.5">
            <Input value={b.uk} placeholder="укр" onChange={(e) => setBadge(i, { ...b, uk: e.target.value })} />
            <Input value={b.en} placeholder="eng" onChange={(e) => setBadge(i, { ...b, en: e.target.value })} />
            <Btn
              variant="danger"
              title="Видалити"
              className="!px-0"
              onClick={() => set({ badges: data.badges.filter((_, j) => j !== i) })}
            >
              ✕
            </Btn>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="field-label !mb-0">Статистика в hero</span>
        <Btn
          variant="ghost"
          onClick={() => set({ stats: [...data.stats, { value: '', label: { ...emptyLoc } }] })}
        >
          + показник
        </Btn>
      </div>
      <div className="flex flex-col gap-2.5">
        {data.stats.map((s, i) => (
          <div key={i} className="grid grid-cols-[90px_1fr_1fr_38px] items-center gap-2.5">
            <Input
              value={s.value}
              placeholder="6+"
              onChange={(e) => setStat(i, { ...s, value: e.target.value })}
            />
            <Input
              value={s.label?.uk ?? ''}
              placeholder="підпис (укр)"
              onChange={(e) => setStat(i, { ...s, label: { ...s.label, uk: e.target.value } })}
            />
            <Input
              value={s.label?.en ?? ''}
              placeholder="підпис (eng)"
              onChange={(e) => setStat(i, { ...s, label: { ...s.label, en: e.target.value } })}
            />
            <Btn
              variant="danger"
              title="Видалити"
              className="!px-0"
              onClick={() => set({ stats: data.stats.filter((_, j) => j !== i) })}
            >
              ✕
            </Btn>
          </div>
        ))}
      </div>

      <SectionHead n="02" title="Контакти" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email">
          <Input value={data.email} onChange={(e) => set({ email: e.target.value })} />
        </Field>
        <Field label="GitHub URL">
          <Input value={data.github} onChange={(e) => set({ github: e.target.value })} />
        </Field>
        <Field label="Telegram URL">
          <Input value={data.telegram} onChange={(e) => set({ telegram: e.target.value })} />
        </Field>
        <Field label="LinkedIn URL">
          <Input value={data.linkedin} onChange={(e) => set({ linkedin: e.target.value })} />
        </Field>
      </div>
      <LocalizedField
        label="Локація"
        value={data.location ?? emptyLoc}
        onChange={(v) => set({ location: v })}
      />
      <Field label="Посилання на CV (PDF)">
        <Input value={data.cvUrl} onChange={(e) => set({ cvUrl: e.target.value })} />
      </Field>

      <div className="mt-2 flex items-center gap-3">
        <Btn onClick={save} disabled={saving}>
          {saving ? 'Зберігаю…' : 'Зберегти'}
        </Btn>
        {status && <Notice {...status} />}
      </div>
    </div>
  );
}
