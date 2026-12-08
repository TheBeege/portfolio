# Beege's portfolio

Source for [portfolio.beege.works](https://portfolio.beege.works), the portfolio of Bryan "Beege" Berry, an engineering leader in Seoul.

It is a static one-page site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), deployed on Vercel.

## 🌐 Languages

The site is published in English (`/`) and Korean (`/ko/`).

- **Text** lives in `src/data/content/en.ts` and `src/data/content/ko.ts`. Both files share the `HomeContent` type, so a missing translation fails the type check (`npm run check`). `npm run build` alone does not type-check.
- **Language-neutral data** (tags, links, screenshot paths, ordering, the resume link) lives once in `src/data/site.ts`. To add a project, add it there, then add its text to every language file.
- **Interface strings** (nav, buttons, labels) are in `src/i18n/ui.ts`.
- **Detection:** on a first visit to `/`, an inline script sends visitors whose browser prefers Korean to `/ko/`. Choosing a language with the switcher is saved in `localStorage` and always wins over detection. Direct links to `/ko/`, navigation from another page on this site, Back/Forward, and reloads are never redirected.

## 🚀 Project structure

```text
/
├── public/                  Static files: favicon, OG image, project screenshots
├── src/
│   ├── components/          HomePage and its sections, cards, lightbox, nav
│   ├── data/
│   │   ├── site.ts          Language-neutral data
│   │   └── content/         Per-language text (en.ts, ko.ts) and its types
│   ├── i18n/                Locale config and interface strings
│   ├── layouts/             Page shell, meta and hreflang tags
│   ├── pages/               index.astro (English) and ko/index.astro (Korean)
│   └── styles/global.css    Tailwind theme and global styles
└── astro.config.mjs         Site URL, i18n routing, sitemap
```

Project screenshots go in `public/projects/<project-id>/`. A screenshot listed in `site.ts` that isn't there yet renders as a placeholder.

## 🧞 Commands

Run from the project root:

| Command           | Action                                            |
| :---------------- | :------------------------------------------------ |
| `npm install`     | Install dependencies                              |
| `npm run dev`     | Start the dev server at `localhost:4321`          |
| `npm run check`   | Type-check, including that every translation exists |
| `npm run build`   | Build the production site to `./dist/`            |
| `npm run preview` | Preview the build locally                         |
