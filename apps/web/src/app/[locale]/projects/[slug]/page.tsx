import Link from 'next/link';
import { notFound } from 'next/navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import { getProject } from '@/lib/api';
import { getDict, isLocale } from '@/lib/i18n';
import { loc } from '@/lib/types';

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const project = await getProject(slug);
  if (!project) notFound();

  const dict = getDict(locale);
  const paragraphs = loc(project.description, locale).split(/\n{2,}/);

  return (
    <>
      <AnimatedBackground />
      <main className="fade-in relative z-[1] mx-auto max-w-3xl px-8 pb-24 pt-14">
        <Link
          href={`/${locale}#projects`}
          className="font-mono text-[13px] text-dim transition-colors hover:text-fg"
        >
          ← {dict.projects.back}
        </Link>

        <div className="mt-8 font-mono text-xs text-dim">
          /{project.slug}
          {project.year ? ` · ${project.year}` : ''}
        </div>
        <h1 className="mt-2 text-[clamp(40px,6vw,64px)] font-bold leading-[1.05] tracking-[-0.025em]">
          {loc(project.title, locale)}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{loc(project.summary, locale)}</p>

        <div className="mt-7 flex flex-wrap items-center gap-3.5">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost px-5 py-3 text-xs">
              {dict.projects.github} ↗
            </a>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-primary px-5 py-3 text-xs">
              {dict.projects.demo} ↗
            </a>
          )}
        </div>

        {project.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.coverImage}
            alt={loc(project.title, locale)}
            className="mt-10 w-full rounded-[3px] border border-line"
          />
        )}

        <div className="card mt-10 p-8">
          <h2 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            {dict.projects.all_tech}
          </h2>
          <ul className="mb-8 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-[2px] border border-line-strong px-3 py-1.5 font-mono text-[13px] text-soft"
              >
                {t}
              </li>
            ))}
          </ul>
          {paragraphs.map((p, i) => (
            <p key={i} className="mb-4 whitespace-pre-line leading-[1.75] text-soft last:mb-0">
              {p}
            </p>
          ))}
        </div>

        {project.images.length > 0 && (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {project.images.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" className="w-full rounded-[3px] border border-line" />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
