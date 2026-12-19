# Somoydip Chakraborty — Personal Portfolio

Premium dark portfolio for an aspiring Product Manager / Product Analyst.
React + Vite + Tailwind CSS v4 + Framer Motion + Lucide icons. No backend needed.

## Run it locally

Requirements: [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install     # install dependencies (first time only)
npm run dev     # start dev server → open the URL it prints (usually http://localhost:5173)
```

Production build:

```bash
npm run build   # outputs static site to dist/
npm run preview # preview the production build locally
```

Open the folder in VS Code (`code .`) and everything works as-is — no Muse, no extra tooling.

## Edit the content (the only file you usually need)

**All text, links, projects, experience, skills and stats live in one file:**

```
src/data/portfolio.js
```

| Want to… | Edit |
|---|---|
| Change name / role / intro / email / socials | `profile` |
| Replace the profile photo | Put your photo in `public/` (e.g. `public/profile.jpg`) and set `profile.photo = './profile.jpg'` |
| Edit the About section | `about.paragraphs`, `about.interests` |
| Add / edit a job | Add an object to `experience` |
| **Add a new project** | Add one object to `projects` (title, tagline, description, tags, optional github, optional demo, accent colour) — the card appears automatically |
| Update GitHub links | `github` field on each project; `profile.github` for your profile |
| Edit skills | `skills` categories |
| Edit achievement stats | `achievements` (value, suffix, label, note) |

Design tokens (colours, fonts) are in `src/index.css` under `@theme`.
Components live in `src/components/` (`Nav`, `Hero`, `Sections`, `Contact`, `ui`).

## Contact form

The form needs no backend: submitting opens the visitor's mail app with the
message pre-filled to `profile.email` (mailto). Nothing is stored.
To use a form service instead (Formspree, Web3Forms…), replace `handleSubmit`
in `src/components/Contact.jsx` with a `fetch()` POST — instructions are in the file.

## Deploy

### GitHub Pages (automatic)
This repo includes `.github/workflows/deploy.yml`. After pushing to GitHub:
1. Repo → **Settings → Pages → Source: GitHub Actions**.
2. Every push to `main` builds and deploys automatically.
3. Live at `https://<username>.github.io/somoydip-portfolio/`.

### Vercel / Netlify
Import the repo, framework preset **Vite**, build command `npm run build`,
output directory `dist`. No other configuration needed (`base: './'` in
`vite.config.js` makes asset paths work anywhere).

## Project structure

```
somoydip-portfolio/
├── index.html                  # SEO / Open Graph meta, fonts
├── public/
│   ├── favicon.svg
│   └── profile-placeholder.svg # ← replace with your photo
├── src/
│   ├── data/portfolio.js       # ← EDIT THIS for all content
│   ├── components/
│   │   ├── Nav.jsx             # sticky glass nav, active-section highlight
│   │   ├── Hero.jsx            # hero, photo card, skills marquee
│   │   ├── Sections.jsx        # About, Experience, Projects, Skills, Achievements
│   │   ├── Contact.jsx         # contact form (mailto) + footer
│   │   └── ui.jsx              # reveal animations, headings, counters
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # Tailwind + design tokens
├── .github/workflows/deploy.yml
└── vite.config.js
```

## Notes

- LinkedIn: https://www.linkedin.com/in/somoydip/ · GitHub: https://github.com/Somoydip
- Project cards with a `github` field link to real repositories (the four APM
  projects in `Somoydip/apm-portfolio`). The Hand Sign Translator, Material
  Gatepass and Incident Management cards intentionally have no public repo link;
  they show a "Code available on request" label instead. To link one later,
  add a `github` URL to that project in `src/data/portfolio.js` and remove its
  `note` field.
