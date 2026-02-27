import { Experience, Project, Skill, Social } from "@/types";

export const PORTFOLIO_DATA = {
    hero: {
        name: "Prudhvi Akula",
        roles: [
            "Junior Full Stack Developer",
            "Engineering Team Lead",
            "Cloud & AI Architect",
            "Vibe Coder",
        ],
        tagline: "Building the impossible.",
    },
    experience: [
        {
            role: "Full Stack Development Intern (Lead Intern)",
            company: "Fission Infotech",
            period: "Aug 2025 - Dec 2025",
            description: [
                "Led task breakdown, tracking, follow-ups, and PR review support for sprint-style execution",
                "Worked across multiple sites/products (fission.it, fission.services, neodrafts.com, pixelrevs.com, keens.org, propflip.online, leadswatch.com, linkswatch.io)",
                "Built responsive UI/components using React/Next.js/Astro + Tailwind and improved UX states (loading/empty/error)",
                "Implemented motion/interaction patterns (Framer Motion/scroll interactions) and polished landing sections",
                "Supported basic DevOps/infra work (Linux, env vars, NGINX routing, DNS/SSL validation, cutover checks)",
                "Wrote handoff notes/checklists/templates to reduce onboarding friction"
            ],
            tags: ["Team Leadership", "Next.js", "React", "Astro", "Tailwind", "DevOps"],
        },
        {
            role: "Full Stack Intern",
            company: "NirveonX",
            period: "Apr 2025 - Jun 2025",
            description: [
                "Built modular Next.js features, routing patterns, and reusable React components",
                "Adopted TypeScript (interfaces/types, typed props/state, safer API contracts)",
                "Consumed REST APIs with solid loading/error/empty states and predictable UX",
                "Worked on real-time communication concepts (WebRTC basics + signaling lifecycle awareness)",
                "Performance mindset: image optimization, lazy-loading, render reduction awareness",
                "Debugging workflow with devtools/network traces and stepwise root-cause isolation"
            ],
            tags: ["Next.js", "TypeScript", "REST APIs", "WebRTC"],
        },
    ] as Experience[],
    projects: [
        {
            title: "PulseOps Lite",
            description: "Multi-Tenant CloudOps Tracker\n• Next.js App Router full-stack with SSR UI + API routes (TypeScript-first)\n• Multi-tenant org scoping (org_id isolation) + authorization boundaries\n• RBAC roles (admin/developer/viewer) with server-side permission checks\n• API key lifecycle (show-once issuance, hashed storage, rotation mindset)\n• Log ingestion API (X-API-Key) + logs explorer with filtering/pagination\n• GitHub Actions cron scheduler for evaluate/process/cleanup automation\n\nGitHub: https://github.com/prudhvi1519/pulseops-lite",
            tags: ["Next.js", "Neon Postgres", "GitHub Actions"],
            role: "Full Stack Developer",
            link: "https://pulseops-lite.vercel.app"
        },
        {
            title: "ClientPulse CRM",
            description: "Secure CRM\n• Next.js App Router with route groups + Server/Client component separation\n• NextAuth sessions + middleware route protection\n• Server-side RBAC enforced in server actions\n• Prisma + Neon Postgres (schema/migrations), migrate deploy discipline\n• Core modules: clients/projects/tasks/payments/add-ons with CRUD workflows\n• Kanban workflow with server-side validation + errors\n• Cron reminders endpoint protected by Bearer secret\n\nGitHub: https://github.com/prudhvi1519/clientpulse-crm",
            tags: ["Next.js", "NextAuth", "Prisma", "Neon Postgres"],
            role: "Full Stack Developer",
            link: "https://clientpulse-crm.vercel.app"
        },
        {
            title: "Pins Studio — Django Build + React Rebuild/Migration",
            description: "• Django full-stack build (MTV), reusable app structure, maintainable layout\n• Auth: signup/login/logout, protected routes, user-only access control\n• Media uploads with server-side validation and safe UGC patterns\n• Feed system with pagination/infinite scroll + “load more” endpoint patterns\n• Like/unlike + comments with ownership authorization\n• React + TypeScript rebuild foundation with Tailwind responsive UI\n\nGitHub: https://github.com/prudhvi1519/Pins-Studio",
            tags: ["Django", "React", "Tailwind", "PostgreSQL"],
            role: "Full Stack Developer",
            link: "https://pins-studio.netlify.app"
        },
    ] as Project[],
    skills: [
        {
            category: "Frontend",
            items: ["Next.js 15", "React", "Tailwind", "Framer Motion", "GSAP"],
        },
        {
            category: "Backend",
            items: ["Python (Django)", "Node.js", "Go (Learning)"],
        },
        {
            category: "Cloud/DevOps",
            items: ["AWS", "GCP", "Docker", "Nginx", "CI/CD", "Linux"],
        },
        {
            category: "The Edge",
            items: ["Vibe Coding", "Prompt Engineering", "AI Agents"],
        },
    ] as Skill[],
    socials: [
        // Add social links if needed later
    ] as Social[]
};
