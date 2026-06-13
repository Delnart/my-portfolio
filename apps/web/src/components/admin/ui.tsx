'use client';

import type { Localized } from '@/lib/types';

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      {children}
    </label>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`field ${props.className ?? ''}`} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`field resize-y ${props.className ?? ''}`} />;
}

export function LocalizedField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
}: {
  label: string;
  value: Localized;
  onChange: (v: Localized) => void;
  multiline?: boolean;
  rows?: number;
}) {
  const render = (lang: 'uk' | 'en') => {
    const common = {
      value: value?.[lang] ?? '',
      placeholder: lang === 'uk' ? 'укр' : 'eng',
    };
    return (
      <div className="relative flex-1">
        <span className="pointer-events-none absolute right-2.5 top-2.5 font-mono text-[10px] uppercase text-dim">
          {lang}
        </span>
        {multiline ? (
          <Textarea
            {...common}
            rows={rows}
            onChange={(e) => onChange({ ...value, [lang]: e.target.value })}
          />
        ) : (
          <Input {...common} onChange={(e) => onChange({ ...value, [lang]: e.target.value })} />
        )}
      </div>
    );
  };
  return (
    <div>
      <span className="field-label">{label}</span>
      <div className={`flex gap-2.5 ${multiline ? 'flex-col' : 'flex-col sm:flex-row'}`}>
        {render('uk')}
        {render('en')}
      </div>
    </div>
  );
}

export function Btn({
  variant = 'primary',
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' | 'danger' }) {
  const base =
    variant === 'primary'
      ? 'btn-primary px-4 py-2.5 text-xs'
      : variant === 'danger'
        ? 'btn-danger px-3.5 py-2.5 text-xs'
        : 'btn-ghost px-3.5 py-2.5 text-xs text-muted hover:text-fg';
  return <button type="button" {...props} className={`${base} ${className ?? ''}`} />;
}

export function Notice({ kind, text }: { kind: 'ok' | 'err'; text: string }) {
  return (
    <p className={`font-mono text-xs ${kind === 'ok' ? 'text-warn' : 'text-danger'}`}>{text}</p>
  );
}

export function SectionHead({
  n,
  title,
  action,
}: {
  n: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-5 mt-9 flex items-baseline justify-between gap-4 border-t border-line pt-5 first:mt-0">
      <div className="flex items-baseline gap-3.5">
        <span className="font-mono text-xs text-dim">{n}</span>
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
      {action}
    </div>
  );
}
