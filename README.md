# Vishal Patel — Portfolio

A modern portfolio site built with Next.js, TypeScript, and Tailwind CSS. Single-page layout with Hero, About, Career, Accomplishments, and Contact (form UI only).

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build (static export)

```bash
npm run build
```

Output is in `out/` and can be deployed to any static host (Vercel, Netlify, etc.).

## Edit content

- **Experience:** `data/experience.ts`
- **Accomplishments:** `data/accomplishments.ts`
- **About roles:** `components/About.tsx` (ROLES array)
- **Footer social links:** `components/Footer.tsx` (SOCIAL array)

## Contact form

The contact form is UI-only (validation + “Thanks” state). To send emails, add an API route or a service (e.g. Formspree, Resend) later.
