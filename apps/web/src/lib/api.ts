import type { Project, SiteContent } from './types';

const API_URL = process.env.API_URL ?? 'http://localhost:4000';

export async function getContent(): Promise<SiteContent> {
  const res = await fetch(`${API_URL}/api/content`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`API недоступне (${res.status})`);
  return res.json();
}

export async function getProject(slug: string): Promise<Project | null> {
  const res = await fetch(`${API_URL}/api/projects/${encodeURIComponent(slug)}`, {
    cache: 'no-store',
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API недоступне (${res.status})`);
  return res.json();
}
