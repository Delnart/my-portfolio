'use client';

import { useEffect, useState } from 'react';
import type { ContactMessage } from '@/lib/types';
import { api } from './api';
import { Btn, Notice } from './ui';

export default function MessagesTab() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const load = () =>
    api<ContactMessage[]>('/messages')
      .then(setMessages)
      .catch((e) => setStatus({ kind: 'err', text: String(e.message) }));

  useEffect(() => {
    void load();
  }, []);

  return (
    <div className="flex flex-col gap-3">
      {status && <Notice {...status} />}
      {messages.map((m) => (
        <div key={m.id} className={`card p-4 ${m.read ? 'opacity-60' : ''}`}>
          <div className="mb-2 flex flex-wrap items-center gap-2.5">
            {!m.read && <span className="h-2 w-2 rounded-full bg-warn" title="Нове" />}
            <span className="font-semibold">{m.name}</span>
            <a href={`mailto:${m.email}`} className="font-mono text-xs text-muted hover:text-fg hover:underline">
              {m.email}
            </a>
            <span className="ml-auto font-mono text-xs text-dim">
              {new Date(m.createdAt).toLocaleString('uk-UA')}
            </span>
          </div>
          <p className="mb-3 whitespace-pre-line text-sm text-soft">{m.message}</p>
          <div className="flex gap-2">
            {!m.read && (
              <Btn
                variant="ghost"
                onClick={() => api(`/messages/${m.id}/read`, { method: 'PATCH' }).then(load)}
              >
                ✓ Прочитано
              </Btn>
            )}
            <Btn
              variant="danger"
              onClick={() =>
                confirm('Видалити повідомлення?') &&
                api(`/messages/${m.id}`, { method: 'DELETE' }).then(load)
              }
            >
              ✕
            </Btn>
          </div>
        </div>
      ))}
      {messages.length === 0 && (
        <p className="text-center font-mono text-[13px] text-dim">повідомлень поки немає</p>
      )}
    </div>
  );
}
