
# Ridgeline — E-Learning Platform (Angular)

An online learning platform built around a "learning path as a trail" concept: courses are checkpoints along a route, progress is elevation gained, and finishing a course is reaching a summit.

Built with **Angular 17** using standalone components (no `NgModule` boilerplate).

---

## Features

- 🌓 **Dark / light theme toggle** — persists across the session
- 🔍 **Live search** across course titles and categories
- 🎚️ **Level filters** — All / Beginner / Intermediate / Advanced
- 🗂️ **Course catalog** — 9 courses across 4 categories (Software Craft, Data & AI, Design, Business)
- 📖 **Course detail modal** — curriculum breakdown, lesson durations, pricing, enroll action
- ❓ **Interactive quiz checkpoint** — sample lesson quiz with instant feedback
- 📊 **Dashboard** — progress rings, weekly streak tracker, earned badges, next-lesson pointer (own route at `/dashboard`)
- 💬 **Testimonials**, **pricing tiers**, and a **newsletter signup** form
- 📱 **Fully responsive** — down to mobile, with a collapsible nav menu
- ♿ **Accessible** — visible focus states, `prefers-reduced-motion` respected

---

## Requirements

- [Node.js](https://nodejs.org) v18 or later
- npm v9 or later

## Getting started

```bash


# 1. Install dependencies
npm install

# 2. Run the dev server
npm start
```

Then open **http://localhost:4200** in your browser. The app reloads automatically when you edit a file.

## Building for production

```bash
npm run build
```

Output is written to `dist/ridgeline-elearning`. Serve that folder with any static host (Netlify, Vercel, nginx, etc.).

---

## Project structure

```
angular-elearning/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── navbar/          # Top nav, theme toggle, mobile menu
│   │   │   ├── hero/            # Landing hero with animated trail SVG
│   │   │   ├── course-card/     # Single course card
│   │   │   ├── course-list/     # Search, filters, grid of course-cards
│   │   │   ├── course-modal/    # Course detail / enroll modal
│   │   │   ├── quiz/            # Interactive quiz checkpoint
│   │   │   ├── dashboard/       # Progress rings, streak, badges
│   │   │   └── footer/
│   │   ├── pages/
│   │   │   ├── home/            # Composes hero, catalog, quiz, dashboard, pricing, etc.
│   │   │   └── dashboard-page/  # Standalone /dashboard route
│   │   ├── models/
│   │   │   └── course.model.ts  # Course, Lesson, CourseLevel, CourseCategory types
│   │   ├── services/
│   │   │   └── course.service.ts # In-memory course data source
│   │   ├── app.component.ts     # Root shell (navbar + router-outlet + footer)
│   │   ├── app.config.ts        # Standalone app providers (router)
│   │   └── app.routes.ts        # Route definitions
│   ├── styles.css               # Shared design tokens (colors, type, spacing)
│   └── index.html
├── angular.json
├── package.json
└── tsconfig*.json
```

## Design tokens

Colors, type, and spacing live as CSS custom properties in `src/styles.css` (e.g. `--gold`, `--moss`, `--parchment`, `--slate`) so the whole theme — including dark mode — can be restyled from one place.

## Notes / next steps

- Course data currently lives in `CourseService` as an in-memory array — swap it for an HTTP call to a real API without touching any components.
- Enrollment and dashboard stats are demo data; wire up a backend/auth provider to make them real.
- No test files are included yet — `ng test` and `ng e2e` can be added with the Angular CLI if needed.

---

Made for people who like maps. 🧭
