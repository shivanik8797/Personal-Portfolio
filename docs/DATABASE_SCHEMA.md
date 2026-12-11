# Database schema

PostgreSQL managed through Prisma 6.19.0. The authoritative schema is [`backend/prisma/schema.prisma`](../backend/prisma/schema.prisma). Each model below has a string primary key. Most IDs use Prisma `cuid()`; Profile uses the fixed ID `main`.

| Model | Purpose | Important fields |
|---|---|---|
| Profile | Public identity | name, headline, bio, about, location, availability, email, githubUrl, linkedinUrl, photoUrl, resumeUrl |
| Project | Project case studies | slug (unique), title, description, category, technologies, githubUrl, liveUrl, imageUrl, featured, problem, solution, contribution, architecture, outcome, screenshots, ownership, displayOrder, sortOrder |
| Skill | Technical skills | name, category, sortOrder |
| Experience | Professional journey | title, organization, startDate, endDate, description, sortOrder |
| Education | Academic history | title, institution, startDate, endDate, description, sortOrder |
| Certificate | Credential gallery | title, issuer, type, description, date, imageUrl, credentialUrl, sortOrder |
| Admin | Private admin account | email (unique), passwordHash, tokenVersion |
| Message | Contact inbox | name, email, subject, message, read, createdAt (indexed) |
| AnalyticsEvent | Interaction counts | type (indexed), path, createdAt |

Project `technologies` and `screenshots` are PostgreSQL string arrays; `featured` and message `read` are booleans; `sortOrder` is an integer. Editable dates and project `displayOrder` are strings. Admin hashes and message contents must not appear in public data responses. The current schema uses independent models, not invented foreign-key relationships.

## Migrations and seed

From `backend`:

```powershell
npm run generate
npm run db:deploy
npm run db:seed
```

Seed inserts the initial content only when the profile is absent and creates the administrator only if none exists. It is not a tool for overwriting edited content. Do not use destructive resets against the live database. Keep migration files under version control and back up the database before schema changes.

To update the administrator credentials, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` privately in the backend environment and run `npm run admin:reset` against the intended database. This changes the stored password hash and increments the token version, invalidating old sessions. Changing only `.env` is insufficient.
