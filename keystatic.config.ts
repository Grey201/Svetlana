import { config, fields, collection, singleton } from '@keystatic/core';
import { categoryOptions, skillOptions } from './src/lib/taxonomy';

const online = import.meta.env?.PUBLIC_KEYSTATIC_ONLINE === 'true';

// ── Повторяющиеся поля ───────────────────────────────────────────────
const heading = {
  anchor: fields.text({ label: 'Якорь для меню (латиницей, без #)' }),
  eyebrow: fields.text({ label: 'Надзаголовок (маленький золотой)' }),
  title: fields.text({ label: 'Заголовок', multiline: true }),
  accent: fields.text({ label: 'Золотая часть заголовка (с новой строки)' }),
};
const button = (label: string) =>
  fields.object(
    {
      label: fields.text({ label: 'Текст кнопки (пусто — кнопки нет)' }),
      href: fields.text({ label: 'Ссылка (/projects, #contact, https://…)' }),
    },
    { label }
  );
const lines = (label: string) =>
  fields.array(fields.text({ label: 'Строка', multiline: true }), {
    label,
    itemLabel: (p) => p.value,
  });
const img = (label: string) =>
  fields.image({ label, directory: 'public/assets', publicPath: '/assets/' });

// ── Блоки главной страницы ───────────────────────────────────────────
// Чтобы добавить новый тип блока: 1) опишите его здесь,
// 2) создайте src/components/blocks/Имя.astro, 3) добавьте в BlockRenderer.astro.
const blocks = fields.blocks(
  {
    hero: {
      label: 'Первый экран (Hero)',
      itemLabel: (p) => `${p.fields.title.value} ${p.fields.accent.value}`,
      schema: fields.object({
        eyebrow: fields.text({ label: 'Надзаголовок' }),
        title: fields.text({ label: 'Имя, строка 1' }),
        accent: fields.text({ label: 'Имя, строка 2 (золотая)' }),
        lead: fields.text({ label: 'Описание', multiline: true }),
        primary: button('Основная кнопка'),
        secondary: button('Вторая кнопка'),
        image: img('Портрет'),
      }),
    },
    ticker: {
      label: 'Бегущая строка',
      schema: fields.object({ items: lines('Пункты') }),
    },
    cards: {
      label: 'Карточки в ряд (экспертиза, принципы)',
      itemLabel: (p) => p.fields.title.value,
      schema: fields.object({
        ...heading,
        columns: fields.select({
          label: 'Колонок на десктопе',
          options: [
            { label: '2', value: '2' },
            { label: '3', value: '3' },
            { label: '4', value: '4' },
          ],
          defaultValue: '3',
        }),
        items: fields.array(
          fields.object({
            title: fields.text({ label: 'Заголовок карточки' }),
            text: fields.text({ label: 'Текст', multiline: true }),
          }),
          { label: 'Карточки', itemLabel: (p) => p.fields.title.value }
        ),
      }),
    },
    split: {
      label: 'Текст + панель со списком (услуга, курс)',
      itemLabel: (p) => p.fields.title.value,
      schema: fields.object({
        ...heading,
        lead: fields.text({ label: 'Описание', multiline: true }),
        button: button('Кнопка'),
        panelTitle: fields.text({ label: 'Заголовок панели' }),
        panelLines: lines('Строки панели'),
      }),
    },
    feature: {
      label: 'Крупная панель с золотой врезкой (интенсив)',
      itemLabel: (p) => p.fields.title.value,
      schema: fields.object({
        ...heading,
        lead: fields.text({ label: 'Описание', multiline: true }),
        button: button('Кнопка'),
        sideSmall: fields.text({ label: 'Врезка: маленький текст' }),
        sideTitle: fields.text({ label: 'Врезка: крупный заголовок' }),
        sideText: fields.text({ label: 'Врезка: описание', multiline: true }),
      }),
    },
    projectsTeaser: {
      label: 'Анонс проектов',
      itemLabel: (p) => p.fields.title.value,
      schema: fields.object({
        ...heading,
        lead: fields.text({ label: 'Описание', multiline: true }),
        button: button('Кнопка'),
        items: lines('Плитки (по одной строке)'),
      }),
    },
    download: {
      label: 'Бонус / скачать PDF',
      itemLabel: (p) => p.fields.title.value,
      schema: fields.object({
        ...heading,
        lead: fields.text({ label: 'Описание', multiline: true }),
        button: button('Кнопка'),
        previewEyebrow: fields.text({ label: 'Превью: надзаголовок' }),
        previewTitle: fields.text({ label: 'Превью: заголовок' }),
        previewLines: lines('Превью: строки'),
        previewNote: fields.text({ label: 'Превью: примечание', multiline: true }),
      }),
    },
    about: {
      label: 'Обо мне (фото + текст)',
      itemLabel: (p) => p.fields.title.value,
      schema: fields.object({
        ...heading,
        image: img('Фото'),
        paragraphs: lines('Абзацы'),
      }),
    },
    text: {
      label: 'Свободный текстовый блок',
      itemLabel: (p) => p.fields.title.value,
      schema: fields.object({ ...heading, paragraphs: lines('Абзацы') }),
    },
    logos: {
      label: 'Логотипы / бренды',
      itemLabel: (p) => p.fields.title.value,
      schema: fields.object({ ...heading, items: lines('Названия') }),
    },
    testimonials: {
      label: 'Отзывы',
      itemLabel: (p) => p.fields.title.value,
      schema: fields.object({
        ...heading,
        items: fields.array(
          fields.object({
            photo: img('Фото (необязательно)'),
            quote: fields.text({ label: 'Отзыв', multiline: true }),
            author: fields.text({ label: 'Имя · должность · проект' }),
          }),
          { label: 'Отзывы', itemLabel: (p) => p.fields.author.value }
        ),
      }),
    },
    resume: {
      label: 'Резюме',
      itemLabel: (p) => p.fields.title.value,
      schema: fields.object({
        ...heading,
        lead: fields.text({ label: 'Описание', multiline: true }),
        primary: button('Основная кнопка'),
        secondary: button('Вторая кнопка'),
      }),
    },
    stats: {
      label: 'Цифры',
      itemLabel: (p) => p.fields.title.value,
      schema: fields.object({
        ...heading,
        items: fields.array(
          fields.object({
            value: fields.text({ label: 'Число' }),
            label: fields.text({ label: 'Подпись' }),
          }),
          { label: 'Показатели', itemLabel: (p) => `${p.fields.value.value} ${p.fields.label.value}` }
        ),
      }),
    },
    cta: {
      label: 'Призыв к действию (контакты)',
      itemLabel: (p) => p.fields.title.value,
      schema: fields.object({
        ...heading,
        lead: fields.text({ label: 'Описание', multiline: true }),
        button: button('Кнопка (например, mailto: или t.me/…)'),
      }),
    },
  },
  { label: 'Блоки страницы' }
);

export default config({
  storage: online
    ? { kind: 'github', repo: (import.meta.env.PUBLIC_KEYSTATIC_REPO || 'owner/repo') as `${string}/${string}` }
    : { kind: 'local' },

  ui: { brand: { name: 'Svetlana Smirnova' } },

  singletons: {
    settings: singleton({
      label: 'Настройки сайта',
      path: 'src/content/settings',
      format: { data: 'json' },
      schema: {
        nameFirst: fields.text({ label: 'Плашка: имя' }),
        nameLast: fields.text({ label: 'Плашка: фамилия' }),
        siteTitle: fields.text({ label: 'Название сайта (для вкладки браузера)' }),
        description: fields.text({ label: 'Описание сайта (SEO)', multiline: true }),
        nav: fields.array(
          fields.object({
            label: fields.text({ label: 'Пункт меню' }),
            href: fields.text({ label: 'Ссылка (/#services, /projects, /blog)' }),
          }),
          { label: 'Меню', itemLabel: (p) => p.fields.label.value }
        ),
        footer: fields.text({ label: 'Подвал' }),
        analytics: fields.text({
          label: 'Код счётчика (HTML, вставляется в <head>)',
          multiline: true,
        }),
      },
    }),
    home: singleton({
      label: 'Главная страница',
      path: 'src/content/home',
      format: { data: 'json' },
      schema: {
        title: fields.text({ label: 'Заголовок вкладки (SEO title)' }),
        blocks,
      },
    }),
    projectsPage: singleton({
      label: 'Страница «Проекты»',
      path: 'src/content/projects-page',
      format: { data: 'json' },
      schema: {
        eyebrow: fields.text({ label: 'Надзаголовок' }),
        title: fields.text({ label: 'Заголовок' }),
        lead: fields.text({ label: 'Описание', multiline: true }),
      },
    }),
  },

  collections: {
    projects: collection({
      label: 'Проекты',
      path: 'src/content/projects/*',
      slugField: 'title',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Название' } }),
        order: fields.integer({ label: 'Порядок (меньше — выше)', defaultValue: 100 }),
        eyebrow: fields.text({ label: 'Подпись над названием (Strategy · PR)' }),
        categories: fields.multiselect({
          label: 'Категории (фильтр сверху)',
          options: categoryOptions,
        }),
        skills: fields.multiselect({
          label: 'Навыки (кликабельные теги)',
          options: skillOptions,
        }),
        image: img('Обложка (нет — будет заглушка)'),
        goal: fields.text({ label: 'Цель', multiline: true }),
        done: fields.text({ label: 'Что сделано', multiline: true }),
        result: fields.text({ label: 'Результат (золотым)', multiline: true }),
        linkLabel: fields.text({ label: 'Текст ссылки', defaultValue: 'Смотреть проект →' }),
        link: fields.text({ label: 'Ссылка на проект' }),
      },
    }),

    posts: collection({
      label: 'Блог',
      path: 'src/content/posts/*',
      slugField: 'title',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Заголовок' } }),
        date: fields.date({ label: 'Дата', defaultValue: { kind: 'today' } }),
        draft: fields.checkbox({ label: 'Черновик (не показывать на сайте)', defaultValue: false }),
        summary: fields.text({ label: 'Краткое описание', multiline: true }),
        cover: fields.image({
          label: 'Обложка',
          directory: 'public/blog',
          publicPath: '/blog/',
        }),
        content: fields.markdoc({ label: 'Текст' }),
      },
    }),
  },
});
