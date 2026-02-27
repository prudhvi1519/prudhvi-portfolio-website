# CONTENT INSERT PLAN

Exact insertion locations inside `src/data/portfolio.ts` constant `PORTFOLIO_DATA`.

## 1. Experience Array (`experience: [...]`)

**To Remove:**
- The first entry: `{ role: "Junior Full Stack Developer", company: "Fission Infotech", period: "Current", ... }` (Conflicts with resume truth-lock).

**To Replace / Update:**
- **Fission Infotech Intern**: Update the title to exactly `"Full Stack Development Intern (Lead Intern)"`, keep dates `"Aug 2025 - Dec 2025"`, and replace the `description` array with the rich bullet points from the resume (Multi-stack SaaS exposure, Leadership + Enablement, etc.).
- **NirveonX Intern**: Update the dates from `"Remote"` to `"Apr 2025 - Jun 2025"`, and replace the `description` array with key bullets from the resume (Next.js app modules, TypeScript adoption, etc.).

## 2. Projects Array (`projects: [...]`)

**To Remove:**
- "Fission.it", "Keens.org", "Neodrafts.com", "Weather Dashboard" (These are not listed as standalone projects in the resume; Fission properties are part of the internship).

**To Replace / Update:**
- **Pins Studio**: Replace the empty tags and placeholder description with the resume bullet points ("Django Build + React Rebuild/Migration"), and add the `github` and `live` link fields (if the `Project` type in `types/index.ts` supports them).

**To Insert (New Entries):**
- **PulseOps Lite**: Insert as a new object in the `projects` array. Include title "PulseOps Lite", description "Multi-Tenant CloudOps Tracker (Next.js + Neon Postgres + GitHub Actions)", bullets from resume, and GitHub/Live links.
- **ClientPulse CRM**: Insert as a new object in the `projects` array. Include title "ClientPulse CRM", description "Secure CRM (Next.js + NextAuth + Prisma + Neon Postgres)", bullets from resume, and GitHub/Live links.

## 3. Certifications Array (If applicable)
- The portfolio currently does not have a `certifications` array in `PORTFOLIO_DATA`. If the user wishes to add them, we will need to add a `certifications` key to `PORTFOLIO_DATA` and update `types/index.ts`. *(Action required: Ask user if they want to add UI for certifications or just ignore them for now).*
