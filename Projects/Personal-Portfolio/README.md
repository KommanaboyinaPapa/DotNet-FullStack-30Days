# Personal Portfolio

A responsive personal portfolio built with Next.js, TypeScript, React, Tailwind CSS, and Framer Motion. It presents profile information, education, skills, experience, projects, credentials, achievements, and contact options.

## Technologies

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion for animations
- Lucide React for icons

## Run locally

Use Node.js 20.9 or newer. From this directory, install the locked dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To check the production build:

```bash
npm run lint
npm run build
npm run start
```

The site uses `next/font/google` for its fonts, so a build needs network access to retrieve those fonts. The contact form submits directly to the configured Formspree endpoint in `src/lib/site.ts`; no separate backend or environment file is required.

## Project layout

- `src/app/` - Next.js page, layout, global styles, and not-found page
- `src/components/` - Navigation, page sections, icons, and animation components
- `src/lib/site.ts` - Portfolio content and site configuration
- `public/` - Profile image, resume, favicon, and static assets

The portfolio contains personal contact information and a resume. Review those public-facing materials before publishing this copy to a public repository or deploying it.
