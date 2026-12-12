# Dhanush S — Developer Portfolio

A clean, professional, single-page portfolio for Dhanush S, Full-Stack Web
Developer. Built with **Next.js 16, React 19, TypeScript and Tailwind CSS 4**.

This is the IT-professional portfolio (the one linked on his resume).
It is developer-first — no film/director content except one line in About.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Build it (production check)

```bash
npm run build
npm start
```

## How to change the text

Edit **`src/data/portfolio.ts`** — every word on the site lives there
(name, bio, skills, projects, experience, education, certifications,
links). You never need to touch the components to update content.

To replace the resume file, overwrite `public/Dhanush_S_Resume.pdf`.

## Project structure

```
src/
  app/
    layout.tsx      # Page shell: fonts, SEO metadata, Navbar + Footer
    page.tsx        # Home page: only the ORDER of the sections
    globals.css     # Tailwind + navy/accent design tokens
  data/
    portfolio.ts    # ALL content — edit text here
  components/
    Navbar.tsx      # Sticky nav + mobile menu ("use client")
    Hero.tsx        # Name, title, tagline, buttons, contact links
    About.tsx       # Bio + 3 focus cards
    Skills.tsx      # Grouped skill tags (no level bars)
    Projects.tsx    # 3 project cards with gradient headers
    Experience.tsx  # Timeline with correct dates
    Education.tsx   # B.Tech + HSC
    Certifications.tsx
    Contact.tsx     # Contact cards + Email Me button
    Footer.tsx      # Copyright line
    SectionHeading.tsx  # Shared navy heading + rule
```

## Deploy on Vercel

1. Push this folder to a new GitHub repository.
2. In Vercel, **Add New → Project → Import** that repository.
3. Framework preset: **Next.js** (auto-detected). No environment
   variables needed. Click **Deploy**.

The live URL will be `https://<project-name>.vercel.app`.
