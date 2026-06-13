'use client';

import { useEffect, useState } from 'react';
import type { Skill } from '@/lib/types';
import { api } from './api';
import { Btn, Input, Notice } from './ui';

const CATEGORIES = [
  { value: 'languages', label: 'Мови' },
  { value: 'frameworks', label: 'Фреймворки' },
  { value: 'tools', label: 'Інфраструктура' },
] as const;

export default function SkillsTab() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState<string>('languages');

  const load = () =>
    api<Skill[]>('/skills').then(setSkills).catch((e) => setStatus({ kind: 'err', text: String(e.message) }));

  useEffect(() => {
    void load();
  }, []);

  async function run(action: () => Promise<unknown>, okText: string) {
    setStatus(null);
    try {
      await action();
      await load();
      setStatus({ kind: 'ok', text: okText });
    } catch (e) {
      setStatus({ kind: 'err', text: e instanceof Error ? e.message : 'Помилка' });
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="card flex flex-col gap-3 p-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <span className="field-label">Нова технологія</span>
          <Input value={newName} placeholder="Напр. Redis" onChange={(e) => setNewName(e.target.value)} />
        </div>
        <select value={newCat} onChange={(e) => setNewCat(e.target.value)} className="field sm:w-44">
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <Btn
          onClick={() =>
            newName.trim() &&
            run(
              () =>
                api('/skills', {
                  method: 'POST',
                  body: JSON.stringify({ name: newName.trim(), category: newCat, order: skills.length + 1 }),
                }).then(() => setNewName('')),
              'Додано ✔',
            )
          }
        >
          + Додати
        </Btn>
      </div>

      {status && <Notice {...status} />}

      {CATEGORIES.map((cat) => {
        const items = skills.filter((s) => s.category === cat.value);
        if (items.length === 0) return null;
        return (
          <div key={cat.value} className="card p-4">
            <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              {cat.label}
            </h3>
            <ul className="flex flex-col gap-2">
              {items.map((s) => (
                <li key={s.id} className="flex items-center gap-2">
                  <Input
                    value={s.name}
                    onChange={(e) =>
                      setSkills(skills.map((x) => (x.id === s.id ? { ...x, name: e.target.value } : x)))
                    }
                  />
                  <Input
                    type="number"
                    value={s.order}
                    className="w-20"
                    title="Порядок"
                    onChange={(e) =>
                      setSkills(
                        skills.map((x) => (x.id === s.id ? { ...x, order: Number(e.target.value) } : x)),
                      )
                    }
                  />
                  <Btn
                    variant="ghost"
                    title="Зберегти"
                    onClick={() =>
                      run(
                        () =>
                          api(`/skills/${s.id}`, {
                            method: 'PATCH',
                            body: JSON.stringify({ name: s.name, order: s.order }),
                          }),
                        'Збережено ✔',
                      )
                    }
                  >
                    Зберегти
                  </Btn>
                  <Btn
                    variant="danger"
                    title="Видалити"
                    onClick={() =>
                      confirm(`Видалити «${s.name}»?`) &&
                      run(() => api(`/skills/${s.id}`, { method: 'DELETE' }), 'Видалено ✔')
                    }
                  >
                    ✕
                  </Btn>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
