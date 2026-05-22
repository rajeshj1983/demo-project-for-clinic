# BrightSmile Dental Clinic Demo

A professional demo dental clinic website built with Next.js pages routing and Tailwind CSS with `darkMode: 'class'`.

## File Tree

```text
dental-clinic-demo/
├─ components/
│  ├─ ContactForm.jsx
│  ├─ DoctorCard.jsx
│  ├─ Footer.jsx
│  ├─ Header.jsx
│  ├─ Hero.jsx
│  ├─ MapEmbed.jsx
│  ├─ ServiceCard.jsx
│  └─ TestimonialCarousel.jsx
├─ data/
│  └─ clinicData.js
├─ pages/
│  ├─ _app.js
│  ├─ about.js
│  ├─ contact.js
│  ├─ doctors.js
│  ├─ index.js
│  ├─ services.js
│  └─ testimonials.js
├─ public/
│  └─ images/
│     ├─ clinic-hero.svg
│     ├─ clinic-team.svg
│     ├─ doctor-ethan.svg
│     ├─ doctor-maya.svg
│     └─ doctor-sofia.svg
├─ styles/
│  └─ globals.css
├─ package.json
├─ postcss.config.js
└─ tailwind.config.js
```

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm start
```

## Deploy To Vercel

1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Keep the default framework preset as Next.js.
4. Deploy.

## Deploy To GitHub Pages

This project includes `.github/workflows/deploy-github-pages.yml`.

1. Push the project to GitHub.
2. In GitHub, open the repository settings.
3. Go to **Pages**.
4. Set **Build and deployment** source to **GitHub Actions**.
5. Push to the `main` branch and wait for the workflow to finish.

The workflow currently uses this repository path:

```text
/demo-project-for-clinic
```

If you rename the GitHub repository, update `NEXT_PUBLIC_BASE_PATH` in `.github/workflows/deploy-github-pages.yml`.

## Customization Notes

Most demo content lives in `data/clinicData.js`. Replace the clinic name, tagline, phone, email, address, hours, services, doctors, and testimonials there. Replace placeholder SVGs in `public/images` with real clinic photography before presenting to a client.
