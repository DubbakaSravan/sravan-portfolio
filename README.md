# Sravan Dubbaka — Portfolio

A personal portfolio built with React 18, TypeScript, Vite 5, Tailwind CSS 3, Framer Motion 11 and Lucide icons.

```bash
npm install
npm run dev        # http://localhost:5190
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build locally
```

## Editing content

All content lives in `src/data/`. You never need to touch the components to update it.

| File | What it holds |
|---|---|
| `profile.ts` | Name, headline, **email / LinkedIn / GitHub**, resume link, contact-form endpoint |
| `experience.ts` | Roles. Add verified `start` and `end` dates (for example `"Jul 2023"`); until then only the duration is shown |
| `projects.ts` | Projects, statuses, architecture layers and (optional) real `links.live` / `links.code` |
| `skills.ts` | Skill groups and honest proficiency levels: `professional`, `working` or `exploring` |

Empty contact fields are **hidden** on the live site, so no placeholder or fake links ever appear. In development, a small banner lists the fields that are still missing.

### Resume

Put your PDF at `public/resume.pdf` and set `resumeUrl: "/resume.pdf"` in `profile.ts`. Until then, the resume buttons open the contact form pre-filled with a resume request.

### Contact form

The form validates input and never pretends a message was sent.

- **With an endpoint**, it delivers for real. Create a free form at Formspree (or any service that accepts JSON POST), then either set `VITE_CONTACT_ENDPOINT=https://formspree.io/f/xxxx` in a `.env` file or paste the URL into `profile.ts`.
- **Without an endpoint but with an email set**, it opens the visitor's email app with the message ready to send.
- **With neither**, it shows a clear message asking the visitor to use your other channels.

## Deploying (free options)

- **Vercel:** import the repository; it detects Vite automatically. Add `VITE_CONTACT_ENDPOINT` under Environment Variables if you use one.
- **Netlify:** set the build command to `npm run build` and the publish directory to `dist`.
- **GitHub Pages:** run `npm run build` and publish `dist/`. If it's served from a sub-path such as `/portfolio/`, set `base: "/portfolio/"` in `vite.config.ts`.

## Notes

- Project artwork is generated in code (abstract app windows plus architecture diagrams), not screenshots, so it never misrepresents a real interface. To use real screenshots instead, add them under `src/assets/` and render them in `ProjectVisual.tsx`.
- Below-the-fold sections are lazy-loaded. Motion respects the visitor's "reduce motion" setting. Deep links such as `/#project/finsta` open a project's details directly.
