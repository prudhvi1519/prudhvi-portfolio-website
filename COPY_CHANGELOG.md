# COPY CHANGELOG

## `src/data/portfolio.ts`

### Experience Section

**Before:**
- "Junior Full Stack Developer", Fission Infotech, "Current" (Fabricated)
- "Full Stack Development Intern & Team Lead", Fission Infotech, "Aug 2025 - Dec 2025" (Short abstract descriptions)
- "Full Stack Intern", NirveonX, "Remote" (Short abstract descriptions)

**After:**
- Removed fabricated "Junior Full Stack Developer" entry entirely to align with resume intern truth-lock.
- Updated Fission Infotech entry to "Full Stack Development Intern (Lead Intern)" with exact 6 bullet points extracted from resume regarding UI, task breakdown, multi-stack exposure, motion patterns, and DevOps.
- Updated NirveonX entry dates to "Apr 2025 - Jun 2025" and replaced bullets with exact 6 bullet points from resume regarding Next.js, TypeScript, REST APIs, WebRTC, and Performance.

### Projects Section

**Before:**
- "Fission.it", "Keens.org", "Neodrafts.com", "Weather Dashboard", "Pins Studio"

**After:**
- Removed "Fission.it", "Keens.org", "Neodrafts.com", "Weather Dashboard" (Not standalone resume projects).
- Updated "Pins Studio" title to include "Django Build + React Rebuild/Migration". Appended GitHub link to description and Live link to `link` field. Added 6 resume-extracted bullets.
- Inserted "PulseOps Lite" with 6 resume-extracted bullets, tags, GitHub link in description, and Live link in `link` field.
- Inserted "ClientPulse CRM" with 7 resume-extracted bullets, tags, GitHub link in description, and Live link in `link` field.

## QA Proof

**Build Command:** `npm run build`
```text
> prudhvi-portfolio-website@0.1.0 build
> next build

   ▲ Next.js 16.0.10 (Turbopack)
   Creating an optimized production build ...
 ✓ Compiled successfully
 ✓ Generating static pages using 3 workers (4/4) in 760.3ms
   Finalizing page optimization ...

Route (app)
┌ ○ /
└ ○ /_not-found

○  (Static)  prerendered as static content
```

**Lint Command:** `npm run lint`
```text
> prudhvi-portfolio-website@0.1.0 lint
> eslint

✖ 28 problems (26 errors, 2 warnings)
```
*(Note: Lint errors were pre-existing `any` type warnings in UI components like `TiltDiv.tsx` and `types/index.ts`. No syntax or typing errors were introduced in `src/data/portfolio.ts` or related to the content changes).*
