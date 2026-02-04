# Portfolio Site Redesign Plan

This document describes how the portfolio site was built and the technical details behind it.

---

## Executed Plan: How the Site Was Built

### Stack and structure

The site is a single-page portfolio built with:

- **Next.js (App Router)** — The React framework that handles routing, layout, and build. The “App Router” means the main structure lives under an `app/` folder.
- **TypeScript** — Typed JavaScript; used for components and data files.
- **Tailwind CSS** — Utility-first CSS; styling is done with classes in the markup (e.g. `text-lg`, `mt-4`).
- **Static export** — The site is built as plain HTML, CSS, and JavaScript (`output: 'export'` in `next.config.js`), so it can be hosted on any static host (e.g. Netlify, Vercel, GitHub Pages) without a Node server.

### Sections (in order)

1. **Hero** — Full-height banner with your name, a short tagline, and two buttons: “Learn more” (scrolls to About) and “View experience” (scrolls to Career). Uses a background image (tech/analytics style) with a green gradient overlay and a slow zoom animation on the image.
2. **About** — Brief bio plus role pills (IT Analyst, Data Analyst, Solutions Architect, Senior Software Engineer, Senior Analyst). Content is in the component; roles could be moved to a data file later.
3. **Career & Experience** — Vertical timeline: each entry has a green bullet, then a single block of title, period, company, and description. Data comes from `data/experience.ts`. Spacing is set so the bullet never overlaps the text.
4. **Accomplishments** — Grid of cards (Education, Certification, Award, etc.). Data comes from `data/accomplishments.ts`. Cards have hover lift and a light shadow.
5. **Footer** — Copyright line and a single link: LinkedIn (URL is editable in `components/Footer.tsx`).

There is no Contact section or form; the nav has four items: Home, About, Career, Accomplishments.

### Design and behavior

- **Colors** — Dark green palette (e.g. `#14532d`, `#166534`) with gradients for the hero and buttons. Light and dark themes are driven by `prefers-color-scheme` in `app/globals.css` via CSS variables.
- **Typography** — Playfair Display for headings, Plus Jakarta Sans for body text; both loaded via Next.js from Google Fonts and applied via CSS variables in `app/layout.tsx`.
- **Navigation** — Sticky header with anchor links (`/#about`, `/#career`, etc.). The active section is highlighted using an Intersection Observer that watches which section is in view. On small screens, the nav collapses to a hamburger menu.
- **Scroll behavior** — Smooth scrolling for anchor links. Sections and some inner elements (e.g. timeline items, accomplishment cards) fade in and move up slightly when they enter the viewport, using a shared `FadeInSection` component that uses Intersection Observer and optional stagger delays.
- **Hero** — Background image from Unsplash (tech/analytics), green overlay for readability and branding, and a long-duration zoom animation on the image. Next.js `Image` is used with `images.unoptimized: true` so it works with static export.

### File layout (as built)

- **`app/layout.tsx`** — Root HTML: fonts, Nav, main content area, Footer. Wraps every page.
- **`app/page.tsx`** — The single page: renders Hero, About, Career, Accomplishments in order.
- **`app/globals.css`** — Global styles: CSS variables for colors and gradients, smooth scroll, utility classes (e.g. `.animate-in-view`, `.bg-gradient-accent`).
- **`components/`** — Reusable UI:
  - **Nav.tsx** — Sticky nav, section links, mobile menu, active-section highlight.
  - **Footer.tsx** — Copyright and LinkedIn link.
  - **Hero.tsx** — Banner with background image, overlay, headline, tagline, two buttons.
  - **Section.tsx** — Wrapper for content sections (max-width, padding, optional contrast background).
  - **Button.tsx** — Primary (gradient) and secondary (outline) link-styled buttons.
  - **FadeInSection.tsx** — Wrapper that fades in and slides up when scrolled into view; supports stagger delay.
  - **About.tsx**, **Career.tsx**, **Accomplishments.tsx** — Section content; they use Section and FadeInSection where needed.
- **`data/experience.ts`** — Array of career entries (title, company, period, description).
- **`data/accomplishments.ts`** — Array of accomplishment entries (title, type, detail, year).
- **`tailwind.config.ts`** — Tailwind theme: custom colors (from CSS variables), font families, keyframe animations (fade-in, hero zoom), animation utilities.
- **`next.config.js`** — `output: 'export'`, `images.unoptimized: true`, and `images.remotePatterns` for the Unsplash hero image.

---

## Technical Explanation (For Developers with Some or Rusty Experience)

This section explains the main technical ideas so someone with basic coding experience (or who hasn’t coded in a while) can follow how the site works.

### What is Next.js?

Next.js is a framework built on top of React. React is a library for building UIs with reusable “components” (pieces of the page that have their own structure and behavior). Next.js adds:

- **File-based routing** — The `app/` folder defines routes. `app/page.tsx` is the home page (`/`). Adding `app/about/page.tsx` would create an `/about` page.
- **Layouts** — `app/layout.tsx` wraps all pages, so the nav and footer appear everywhere without repeating code.
- **Build and export** — Running `npm run build` with `output: 'export'` produces a static site (HTML, CSS, JS files) in the `out/` folder. No server is required at runtime.

### What is the App Router?

The “App Router” is Next.js’s current way of organizing routes and layouts. Everything under `app/` is part of it:

- **`layout.tsx`** — Wraps its segment and all children. The root `app/layout.tsx` wraps the whole app.
- **`page.tsx`** — Defines the actual page content for that URL. So `app/page.tsx` is the content for `/`.

There are no separate “pages” in this project; there is one `page.tsx` that renders all four sections one after another. “Navigation” is done with anchor links (`#about`, `#career`) that scroll to sections on the same page.

### How does styling work (Tailwind + CSS variables)?

- **Tailwind** — You apply classes directly in JSX, e.g. `className="text-lg mt-4 text-green-800"`. Tailwind compiles these into a single CSS file. The project also extends Tailwind in `tailwind.config.ts` (e.g. custom colors that point to CSS variables, custom animations).
- **CSS variables** — In `app/globals.css`, variables like `--color-accent` and `--gradient-hero-soft` are defined. That way, changing the green theme or switching light/dark only requires changing those variables. Tailwind classes like `text-[var(--color-text)]` or a utility like `.bg-gradient-accent` use these variables so the whole site stays consistent.

### How do components and data fit together?

- **Components** — Each section (Hero, About, Career, Accomplishments) is a React component: a function that returns JSX (the HTML-like structure). For example, `Career.tsx` imports the list from `data/experience.ts`, loops over it with `.map()`, and for each item renders a timeline bullet plus a block of title, company, and description.
- **Data files** — `data/experience.ts` and `data/accomplishments.ts` export arrays of objects. To change your career or accomplishments, you edit those files; the components stay the same. This keeps “content” separate from “layout and behavior.”

### How does the scroll animation work?

- **FadeInSection** — A small client component (“use client”) that wraps a block of content. It uses the browser’s **Intersection Observer** API: when the wrapped element enters the viewport (or crosses a threshold), the component adds a class like `in-view`. CSS then transitions opacity and a small vertical offset so the block “fades in and moves up.” Optional “stagger” delays (via data or props) make multiple items (e.g. timeline entries or cards) animate one after another.
- **Smooth scrolling** — In `globals.css`, `html { scroll-behavior: smooth; }` makes anchor links (e.g. clicking “Learn more”) scroll smoothly to the target section instead of jumping.

### How does the hero image work with static export?

- Next.js normally optimizes images on a server. With **static export** (`output: 'export'`), there is no server at runtime, so the default image optimization is not available.
- The config sets **`images.unoptimized: true`** so the `Image` component still works: it just uses the image URL as-is (here, an Unsplash URL). The hero image is loaded from Unsplash, and the green overlay is drawn on top via absolutely positioned divs so the text stays readable and on-brand.
- **`images.remotePatterns`** tells Next.js which external image domains are allowed (e.g. `images.unsplash.com`); that’s required when using external URLs with the `Image` component.

### Summary

The site is a single-page portfolio: one HTML page with four main sections, built with Next.js (App Router), TypeScript, and Tailwind. Content for career and accomplishments lives in `data/`; layout and behavior live in `components/` and `app/`. Styling uses CSS variables for theming and Tailwind for layout and utilities. Scroll animations use Intersection Observer in a reusable component; the hero uses an external image with a green overlay and a CSS zoom animation. The result is exported as static files for simple hosting.
