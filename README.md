# Devendra Pratap Singh — Portfolio

A premium, fully responsive personal portfolio for **Devendra Pratap Singh**, AI/ML Engineer.
Built with **React 19 + Vite 8 + Tailwind CSS 4 + Framer Motion + Lucide icons + Lenis** smooth scrolling.

## Highlights

- Editorial hero with animated headline, current-role status and circular rotating badge
- About section with portrait, highlights and animated counters
- Experience timeline with scroll-linked progress line and AIONOS shown as the current role
- Interactive skills explorer (7 tabbed groups with animated chips)
- Four featured project cards with custom CSS/SVG visuals and spotlight hover effects
- Education and certifications section
- Contact section with validated form, copy-email button, social links and resume download
- Smooth scrolling (Lenis), page-load preloader, custom cursor, scroll progress bar, reveal animations
- Fully responsive down to 390 px, semantic HTML, accessible focus states, reduced-motion support
- SEO meta tags, Open Graph/Twitter cards and JSON-LD Person schema

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | React 19, Vite 8 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Animation | Framer Motion, Lenis smooth scroll |
| Icons | Lucide React (plus custom GitHub/LinkedIn SVGs) |
| Fonts | Bricolage Grotesque, Instrument Sans, Instrument Serif (Google Fonts) |

## Run locally

Requires **Node.js 20.19+ or 22.12+** and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# → http://localhost:5173

# 3. Production build
npm run build

# 4. Preview the production build
npm run preview
# → http://localhost:4173
```

## Deploy

The output is a static site in `dist/`, so it can be deployed anywhere:

- **Netlify / Vercel:** build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** if you deploy to `https://<user>.github.io/<repo>/`, add
  `base: '/<repo>/'` inside `vite.config.js`, rebuild and publish `dist/`. If you use a
  custom domain or a `username.github.io` repository, the default base works.

## Project structure

```
devendra-portfolio/
├── index.html                  # SEO meta, fonts, JSON-LD schema
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── images/
│   │   ├── portrait-hero.jpg   # hero headshot
│   │   └── portrait-about.jpg  # about headshot
│   └── resume/
│       └── Devendra_Pratap_Singh_Resume.pdf
├── src/
│   ├── main.jsx
│   ├── App.jsx                 # page composition
│   ├── index.css               # Tailwind theme tokens + global styles
│   ├── data/
│   │   └── profile.js          # ALL content: profile, experience, skills, projects, education
│   ├── hooks/
│   │   ├── useLenis.js         # smooth scrolling + scrollToId helper
│   │   └── useActiveSection.js # nav scroll-spy
│   └── components/
│       ├── Preloader.jsx
│       ├── CustomCursor.jsx
│       ├── ScrollProgress.jsx
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── Marquee.jsx
│       ├── About.jsx
│       ├── Experience.jsx
│       ├── Skills.jsx
│       ├── Projects.jsx
│       ├── Education.jsx
│       ├── Contact.jsx
│       ├── Footer.jsx
│       ├── ui/
│       │   ├── Reveal.jsx
│       │   ├── SectionHeading.jsx
│       │   ├── MagneticButton.jsx
│       │   └── SocialIcons.jsx
│       └── visuals/
│           └── ProjectVisual.jsx  # four custom project illustrations
└── .env.example
```

## Editing content

Everything textual lives in **`src/data/profile.js`** — name, role, summary, contact
details, social URLs, stats, experience entries, skill groups, projects, education,
certifications and the marquee list. Edit that one file to update the site.

- **Photos:** replace `public/images/portrait-hero.jpg` and
  `public/images/portrait-about.jpg` (portrait 4:5 works best).
- **Resume:** replace `public/resume/Devendra_Pratap_Singh_Resume.pdf` with your latest
  PDF (keep the same filename, or update `profile.resume`).
- **Colours and fonts:** change the design tokens at the top of `src/index.css`
  (`@theme` block: `--color-accent`, `--color-ink`, `--color-paper`, font families, etc.).

## Contact form

By default the form validates the fields and opens the visitor's email app with the
message pre-filled to `idevendrasingh5@gmail.com` — no backend required.

To send submissions without an email client, create a form on [Formspree](https://formspree.io)
(or any endpoint accepting JSON `POST` with `name`, `email`, `message`) and set the endpoint:

```bash
cp .env.example .env
# then in .env:
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
```

Restart the dev server (or rebuild) after changing `.env`.

## Notes

- `npm run build` output is in `dist/`.
- The resume PDF in `public/resume/` was generated from the updated profile details.
- Each project in `src/data/profile.js` has a `links` array. Add entries such as
  `{ label: 'Live demo', href: 'https://…', type: 'live' }` or
  `{ label: 'Source code', href: 'https://github.com/…', type: 'code' }` and the card
  will render matching buttons automatically. The projects section also links to your
  GitHub profile.
- Reduced-motion users get static content with animations disabled.
