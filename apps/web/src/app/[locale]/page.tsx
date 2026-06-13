import { notFound } from 'next/navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import Projects from '@/components/Projects';
import Section from '@/components/Section';
import Skills from '@/components/Skills';
import Ticker from '@/components/Ticker';
import { getContent } from '@/lib/api';
import { getDict, isLocale } from '@/lib/i18n';
import { loc } from '@/lib/types';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDict(locale);
  const { settings, skills, projects, experience } = await getContent();

  if (!settings) {
    return (
      <main className="flex min-h-screen items-center justify-center font-mono text-sm text-muted">
        База порожня — запусти seed: npm run db:seed
      </main>
    );
  }

  const role = loc(settings.role, locale);
  const groups = ['languages', 'frameworks', 'tools'].map((cat) =>
    skills
      .filter((s) => s.category === cat)
      .map((s) => s.name)
      .join(' · '),
  );
  const phrases = [role, ...groups].filter(Boolean);

  const giantWord = (settings.role?.en || 'Fullstack').split(' ')[0].toUpperCase();

  const badges = (settings.badges ?? []).map((b) => loc(b, locale)).filter(Boolean);
  const stats = (settings.stats ?? [])
    .map((s) => ({ value: s.value, label: loc(s.label, locale) }))
    .filter((s) => s.value);

  return (
    <>
      <AnimatedBackground />
      <Navbar locale={locale} dict={dict} nick={settings.nick} />
      <main>
        <Hero
          name={loc(settings.name, locale)}
          nick={settings.nick}
          tagline={loc(settings.tagline, locale)}
          badges={badges}
          stats={stats}
          github={settings.github}
          phrases={phrases}
          giantWord={giantWord}
          dict={dict}
        />

        <Ticker items={skills.map((s) => s.name)} />

        <Section id="skills" index="01" title={dict.sections.skills} numberSide="left">
          <Skills skills={skills} dict={dict} />
        </Section>

        <Section id="projects" index="02" title={dict.sections.projects} numberSide="right">
          <Projects projects={projects} locale={locale} dict={dict} />
        </Section>

        <Section id="experience" index="03" title={dict.sections.experience} numberSide="left">
          <Experience items={experience} locale={locale} dict={dict} />
        </Section>

        <Section id="contact" index="04" title={dict.sections.contact} numberSide="right">
          <Contact settings={settings} locale={locale} dict={dict} nick={settings.nick} />
        </Section>
      </main>
      <Footer name={loc(settings.name, locale)} github={settings.github} />
    </>
  );
}
