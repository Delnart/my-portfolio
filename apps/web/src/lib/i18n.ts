import type { Locale } from './types';

export const locales: Locale[] = ['uk', 'en'];

const dictionaries = {
  uk: {
    nav: { about: 'Про мене', skills: 'Стек', projects: 'Проєкти', experience: 'Досвід', contact: 'Контакти' },
    hero: {
      eyebrow: '// фуллстак-розробка · портфоліо',
      cta_projects: 'Дивитись проєкти',
      scroll: 'скрол',
    },
    sections: {
      about: 'Про мене',
      skills: 'Стек',
      projects: 'Проєкти',
      experience: 'Досвід',
      contact: 'Контакти',
    },
    skills: { languages: 'Мови', frameworks: 'Фреймворки', tools: 'Інфраструктура' },
    projects: { featured: 'топ', view: 'Детальніше', github: 'GitHub', demo: 'Продукт', back: 'назад до проєктів', all_tech: 'технології', shot: 'скріншот проєкту', stack: 'стек' },
    experience: { work: 'робота', education: 'освіта' },
    contact: {
      lead: 'відкритий до цікавих проєктів. найшвидше — телеграм:',
      form_lead: 'або надішли повідомлення прямо звідси:',
      name: "Ім'я",
      email: 'Email',
      message: 'Повідомлення',
      send: 'Надіслати',
      sending: 'Надсилаю…',
      success: 'Повідомлення надіслано ✓',
      error: 'Не вдалося надіслати. Спробуй ще раз.',
      cv: 'Завантажити CV',
    },
    notFound: { title: 'Сторінку не знайдено', text: 'Перекидаю на головну…' },
  },
  en: {
    nav: { about: 'About', skills: 'Stack', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    hero: {
      eyebrow: '// fullstack engineering · portfolio',
      cta_projects: 'View projects',
      scroll: 'scroll',
    },
    sections: {
      about: 'About me',
      skills: 'Stack',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
    },
    skills: { languages: 'Languages', frameworks: 'Frameworks', tools: 'Infrastructure' },
    projects: { featured: 'top', view: 'Details', github: 'GitHub', demo: 'Live', back: 'back to projects', all_tech: 'technologies', shot: 'project screenshot', stack: 'stack' },
    experience: { work: 'work', education: 'education' },
    contact: {
      lead: 'open to interesting projects. telegram is the fastest:',
      form_lead: 'or send a message right from here:',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send',
      sending: 'Sending…',
      success: 'Message sent ✓',
      error: 'Failed to send. Please try again.',
      cv: 'Download CV',
    },
    notFound: { title: 'Page not found', text: 'Taking you home…' },
  },
};

export type Dict = (typeof dictionaries)['uk'];

export function getDict(locale: Locale): Dict {
  return dictionaries[locale] ?? dictionaries.uk;
}

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}
