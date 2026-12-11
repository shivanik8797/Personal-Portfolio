# Project blueprint

## Purpose

A recruiter-focused, full-stack personal portfolio with a public showcase and a private content administration workspace. Project evidence takes priority over participation certificates.

## Architecture

```mermaid
flowchart TD
    Visitor[Public visitor] --> UI[React / Vite frontend]
    Admin[Administrator] --> UI
    UI -->|JSON REST API| API[Express backend]
    API --> Auth[JWT and authorization]
    API --> ORM[Prisma ORM]
    ORM --> DB[(PostgreSQL / Neon)]
    UI -->|Public repository data| GH[GitHub API]
    UI --> Assets[Public images and resume]
```

## Public experience

Home, selected projects, all-projects page, individual case studies, resume, biography, skills, education, experience, certificate gallery, GitHub and contact. The frontend can use bundled portfolio content if the public API is unavailable; this does not mean the database is online. Contact and admin actions require a functioning API.

## Administrative experience

The administrator signs in at `/admin/login`. Protected routes support profile, project, skills, experience, education and certificate editing, dashboard statistics and contact message management. Authentication is enforced by the API, not merely the route guard. Sessions are in memory and a refresh requires sign-in again.

## Data lifecycle

Initial records come from `backend/prisma/content.json`. The frontend fallback is `frontend/src/data/personal-content.json`. Seeding inserts the initial profile and resources when absent, and preserves subsequent edits. The database is authoritative when the API is available. Asset files are served by the frontend; edits reference safe asset paths or HTTPS URLs.

## Content order

1. SmartStock AI — independent.
2. BillBuddy — independent.
3. Artisan AI — collaborative; AI Search & Pricing contributor.
4. Crisis Connect — independent local prototype.
5. AgriNexus — independent.
6. GlitchLens AI — independent.

## Release acceptance

Validate API health, expected records, admin authentication and authorization, contact persistence, CRUD operations, browser navigation and production build. Check mobile layouts, keyboard interaction, privacy of assets and deployed CORS. Public hosting remains a separate release step.
