import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const settingsData = {
  name: { uk: "Ваше Ім'я", en: 'Your Name' },
  nick: 'nickname',
  role: { uk: 'Fullstack-розробник', en: 'Fullstack Developer' },
  tagline: {
    uk: 'Будую вебпродукти від бекенду до фронтенду: API, бази даних, інфраструктура та інтерфейси.',
    en: 'I build web products end to end: APIs, databases, infrastructure and interfaces.',
  },
  about: {
    uk: 'Короткий опис про себе: ким ви є, з якими технологіями працюєте та що вас цікавить. Відредагуйте цей текст в адмінці.',
    en: 'A short note about yourself: who you are, the technologies you work with and what you are into. Edit this text in the admin panel.',
  },
  badges: [
    { uk: 'Бейдж перший', en: 'Badge one' },
    { uk: 'Бейдж другий', en: 'Badge two' },
  ],
  stats: [
    { value: '6+', label: { uk: 'мов програмування', en: 'programming languages' } },
    { value: '10+', label: { uk: 'проєктів', en: 'projects' } },
    { value: '3', label: { uk: 'роки досвіду', en: 'years of coding' } },
  ],
  location: { uk: 'Місто, Країна', en: 'City, Country' },
  email: 'you@example.com',
  github: 'https://github.com/username',
  linkedin: 'https://linkedin.com/in/username',
  telegram: 'https://t.me/username',
  cvUrl: '',
};

async function main() {
  const existing = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (existing) {
    console.log('Seed: дані вже є, пропускаю.');
    return;
  }

  await prisma.siteSettings.create({ data: { id: 1, ...settingsData } });

  await prisma.skill.createMany({
    data: [
      { name: 'Python', category: 'languages', order: 1 },
      { name: 'TypeScript', category: 'languages', order: 2 },
      { name: 'PHP', category: 'languages', order: 3 },
      { name: 'Java', category: 'languages', order: 4 },
      { name: 'C#', category: 'languages', order: 5 },
      { name: 'C', category: 'languages', order: 6 },
      { name: 'NestJS', category: 'frameworks', order: 1 },
      { name: 'Next.js', category: 'frameworks', order: 2 },
      { name: 'Laravel', category: 'frameworks', order: 3 },
      { name: 'Docker', category: 'tools', order: 1 },
      { name: 'PostgreSQL', category: 'tools', order: 2 },
      { name: 'Git', category: 'tools', order: 3 },
      { name: 'Linux', category: 'tools', order: 4 },
    ],
  });

  await prisma.project.createMany({
    data: [
      {
        slug: 'project-one',
        title: { uk: 'Проєкт один', en: 'Project One' },
        summary: {
          uk: 'Короткий опис проєкту для картки в списку.',
          en: 'A short project summary for the list card.',
        },
        description: {
          uk: 'Повний опис проєкту: що це, які задачі вирішує, які технології використані.\n\nВідредагуйте цей текст в адмінці.',
          en: 'Full project description: what it is, what problems it solves, which technologies are used.\n\nEdit this text in the admin panel.',
        },
        year: '2025',
        tech: ['NestJS', 'PostgreSQL', 'Docker'],
        githubUrl: 'https://github.com/username',
        demoUrl: '',
        featured: true,
        order: 1,
      },
      {
        slug: 'project-two',
        title: { uk: 'Проєкт два', en: 'Project Two' },
        summary: {
          uk: 'Короткий опис проєкту для картки в списку.',
          en: 'A short project summary for the list card.',
        },
        description: {
          uk: 'Повний опис проєкту: що це, які задачі вирішує, які технології використані.\n\nВідредагуйте цей текст в адмінці.',
          en: 'Full project description: what it is, what problems it solves, which technologies are used.\n\nEdit this text in the admin panel.',
        },
        year: '2024',
        tech: ['PHP', 'Laravel', 'MySQL', 'Redis'],
        githubUrl: 'https://github.com/username',
        demoUrl: '',
        featured: true,
        order: 2,
      },
      {
        slug: 'project-three',
        title: { uk: 'Проєкт три', en: 'Project Three' },
        summary: {
          uk: 'Короткий опис проєкту для картки в списку.',
          en: 'A short project summary for the list card.',
        },
        description: {
          uk: 'Повний опис проєкту: що це, які задачі вирішує, які технології використані.\n\nВідредагуйте цей текст в адмінці.',
          en: 'Full project description: what it is, what problems it solves, which technologies are used.\n\nEdit this text in the admin panel.',
        },
        year: '2024',
        tech: ['Python', 'FastAPI', 'Docker'],
        githubUrl: 'https://github.com/username',
        demoUrl: '',
        featured: false,
        order: 3,
      },
    ],
  });

  await prisma.experience.createMany({
    data: [
      {
        kind: 'work',
        title: { uk: 'Посада', en: 'Job title' },
        organization: { uk: 'Назва організації', en: 'Organization name' },
        period: '2025 — зараз',
        description: {
          uk: 'Опис обовʼязків та досягнень. Відредагуйте в адмінці.',
          en: 'Description of responsibilities and achievements. Edit in the admin panel.',
        },
        order: 1,
      },
      {
        kind: 'education',
        title: { uk: 'Навчальний заклад', en: 'School / University' },
        organization: { uk: 'Місто', en: 'City' },
        period: '2025 — зараз',
        description: {
          uk: 'Що ви вивчаєте або вивчали. Відредагуйте в адмінці.',
          en: 'What you study or studied. Edit in the admin panel.',
        },
        order: 2,
      },
    ],
  });

  console.log('Seed: готово.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
