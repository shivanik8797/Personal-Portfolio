# Shivani Kumari — Personal Portfolio
## Live Demo

Explore my fully deployed personal portfolio website.

[Visit Live Portfolio](https://personal-portfolio-woad-eight-27.vercel.app/)

## Source Code

[GitHub Repository](https://github.com/shivanik8797/Personal-Portfolio)

**Full-Stack Developer · Aspiring AI/ML Engineer**

A full-stack personal portfolio showcasing independent software projects, AI-assisted applications, collaborative engineering work and technical achievements. The application combines a cinematic editorial interface with database-backed portfolio content and a private administration workspace.

[GitHub](https://github.com/shivanik8797) · [LinkedIn](https://www.linkedin.com/in/shivani-kumari-142035388) · [Email](mailto:shivanik8797@gmail.com)

## Highlights

- Six curated projects, including five independent projects and one collaborative project.
- Three supplied live project links, five source repositories, and 31 project screenshots.
- Twenty certificate records, searchable gallery and enlarged previews.
- Responsive dark/light interface, portrait-led hero, editorial case studies and command palette.
- Downloadable resume, contact form and opt-in interaction analytics.
- Private admin workspace for portfolio content management and contact messages.
- REST API, PostgreSQL persistence, JWT authentication and scrypt password hashing.

## Selected projects

| Project | Ownership | Source | Live demo |
|---|---|---|---|
| SmartStock AI | Independent | [GitHub](https://github.com/shivanik8797/SmartStock) | [Website](https://smart-stock-lake.vercel.app/) |
| BillBuddy | Independent | [GitHub](https://github.com/shivanik8797/Bill-Buddy) | [Website](https://bill-buddy-eight-mu.vercel.app/) |
| Artisan AI | Collaborative — AI Search & Pricing contributor | [GitHub](https://github.com/Shivank247/ARTISAN-AI) | [Website](https://artisan-ai-xi.vercel.app/) |
| Crisis Connect | Independent — local prototype | Not published | — |
| AgriNexus | Independent | [GitHub](https://github.com/shivanik8797/Agrinexus) | — |
| GlitchLens AI | Independent | [GitHub](https://github.com/shivanik8797/GlitchLens-AI) | — |

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, React Router, Tailwind CSS, Motion, Lucide |
| Backend | Node.js, Express, REST API |
| Database | PostgreSQL (Neon), Prisma ORM |
| Security | JWT, scrypt, Helmet, CORS, request validation and rate limiting |
| Deployment targets | Vercel (frontend), Render (backend) |

## Repository structure

```text
Personal-Portfolio/
├── frontend/           # React application and public assets
│   ├── public/
│   ├── src/
│   └── scripts/
├── backend/            # Express API and Prisma database layer
│   ├── prisma/
│   ├── src/
│   ├── scripts/
│   └── test/
├── docs/               # Architecture, design, API, database and deployment
├── .gitignore
└── README.md
```

## Local setup

Requirements: Git, Node.js 22, npm and a dedicated PostgreSQL database.

```powershell
git clone https://github.com/shivanik8797/Personal-Portfolio.git
cd Personal-Portfolio
cd backend
Copy-Item .env.example .env
npm install
```

For an existing checkout, do not clone again or overwrite an existing `.env`. Configure the backend environment according to [Deployment and setup](docs/DEPLOYMENT.md). Keep all secrets private. Then run:

```powershell
npm run generate
npm run check
npm test
npm run db:deploy
npm run db:seed
npm run dev
```

In a separate terminal at the repository root:

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Set `VITE_API_URL=http://localhost:5000/api` in the frontend environment before starting. Use the port printed by Vite and configure the backend CORS allowlist accordingly.

| Service | Local address |
|---|---|
| Portfolio | http://localhost:5173 |
| Health check | http://localhost:5000/api/health |
| Public data | http://localhost:5000/api/portfolio |
| Admin login | http://localhost:5173/admin/login |

## Verification

From `frontend`, run `npm run check:content` and `npm run build`. From `backend`, run `npm run check` and `npm test`. Check the public pages, authenticated editing, contact-message persistence, responsive layouts and production API connectivity before release. No measured UI/UX or performance score is claimed.

## Documentation

- [Project blueprint](docs/PROJECT_BLUEPRINT.md)
- [UI/UX design](docs/UI_UX_DESIGN.md)
- [API contract](docs/API_CONTRACT.md)
- [Database schema](docs/DATABASE_SCHEMA.md)
- [Deployment and setup](docs/DEPLOYMENT.md)

## Scope and privacy

The contact form stores inquiries in the private admin inbox; it does not automatically send email. Admin edits manage content and asset URLs rather than uploading files. Crisis Connect is a prototype, not a connection to live emergency services. Certificates are presented by their actual credential type. Review public assets before release and never commit credentials. The portfolio's own public deployment URL will be added after release.
