# Archana — Developer Portfolio

A responsive React + Vite portfolio with a black, golden amber and cream visual theme. The original profile portrait and existing portfolio sections are retained.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Portfolio details

- B.Tech CGPA: **8.52**
- Intermediate: 91.5%
- SSC: 10 CGPA
- Resume download: `public/Archana_Resume.pdf` (the original Full Stack resume supplied by Archana)
- Profile photo: `public/profile-photo.jpg`
- GitHub: https://github.com/Archana3261
- LinkedIn: https://www.linkedin.com/in/gopanaboinaarchana
- Email: gopanaboinaarchana17@gmail.com

## Project links and live demos

Project cards currently link to the GitHub profile's repositories page because individual repository URLs were not supplied. Add each exact repository URL and deployed demo URL to the project data in `src/main.jsx` when they are available; the UI intentionally does not invent repository or deployment links.

## Features

- Responsive desktop, tablet and mobile layouts
- Mobile navigation menu
- Download CV navigation link and Home section download button
- GitHub, LinkedIn and email links
- Contact form that opens a pre-addressed email draft
- Scroll reveal effects with reduced-motion accessibility support
- Keyboard focus styles, page metadata and social preview metadata

## Project structure

```text
archana-portfolio/
├── index.html
├── package.json
├── README.md
├── public/
│   ├── Archana_Resume.pdf
│   └── profile-photo.jpg
└── src/
    ├── main.jsx
    └── styles.css
```
