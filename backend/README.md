# Personal Portfolio — Backend

Complete backend matched to Cinematic V2 frontend. No frontend source or styling is replaced.

## Requirements

Node.js 22, npm, a new PostgreSQL database (Neon recommended), and two local terminals. Create an independent database for this portfolio; never use the database of another project.

## Setup on Windows PowerShell

From the Personal-Portfolio root, replace only the old `backend` scaffold with this folder. In a terminal:

```powershell
cd backend
Copy-Item .env.example .env
npm install
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Create a new Neon project/database, select its **direct/non-pooled** connection string, and paste it into `DATABASE_URL` in `.env`. Keep SSL parameters. Paste the generated secret into `JWT_SECRET`, and set your own unique 12–128 character `ADMIN_PASSWORD`. Never share these values or push `.env`. The administrator email is prefilled with your professional email. Use exact allowed frontend origins; Vite's usual port is 5173.

```powershell
npm run check
npm test
npm run db:deploy
npm run db:seed
npm run dev
```

The initial migration creates the tables; seeding inserts the actual portfolio data, not demo content. Re-seeding preserves edits and deletions once the initial profile exists, and does not replace an existing administrator. If you need to change administrator credentials later, set new values in `.env` and run `npm run admin:reset` against the intended database. This invalidates existing sessions.

Health check: http://localhost:5000/api/health. Public content: http://localhost:5000/api/portfolio.

In another terminal, from the root:

```powershell
cd frontend
npm run dev
```

Your frontend `.env` should contain `VITE_API_URL=http://localhost:5000/api`. If Vite uses another port, add the exact origin to backend `FRONTEND_ORIGINS` and restart the backend. Browse to `http://localhost:5173/admin/login` and sign in with your private administrator credentials. The current frontend keeps the token only in memory, so refreshing signs you out by design.

## Test before publishing

- Public portfolio endpoint returns all six projects, 20 certificates and 35 skills; Artisan AI third, Crisis Connect fourth.
- Admin endpoints without a JWT return 401; wrong login returns 401.
- Admin login succeeds and shows dashboard counts.
- Submit one test inquiry using an email you control; check admin Messages, mark read and delete it.
- Edit a harmless profile field, verify public website refreshes, then revert the edit.
- Add/edit/delete a temporary test skill; check database persistence after restarting the backend.
- Verify opt-in analytics and project/resume links. Counts are events, not unique visitors or confirmed downloads.
- Check the public site in mobile/desktop and `npm run build` in frontend.

## Deploy later

Render service root: `backend`. Build command: `npm install && npm run db:deploy`. Start command: `npm start`. Use a dedicated PostgreSQL database and environment variables in Render. Set `NODE_ENV=production`, `FRONTEND_ORIGINS` to the exact deployed HTTPS frontend origin, and set `TRUST_PROXY=1` only if there is one trusted proxy hop (verify your hosting setup). Seed the intended database once from a secure local terminal before opening the deployed backend. Set the frontend Vercel `VITE_API_URL` to your backend HTTPS URL followed by `/api`, and redeploy the frontend. Do not run destructive resets. Hosting availability and limits should be verified before deployment.

## Scope and limits

The GitHub section already uses GitHub's public API directly from the frontend; a duplicate backend GitHub endpoint is unnecessary. Images and resume remain frontend assets; admin editors manage URLs, not file uploads. Contact messages are stored in PostgreSQL and can be read in the admin inbox; no automatic email delivery is included. Analytics record an event type, allowlisted path, and timestamp; the existing frontend uses opt-in. Rate limits are in-process and reset on restart; multi-instance deployments need a shared rate-limit store. Back up the database before future migrations. No public registration endpoint. JWTs expire after two hours. Production credentials must be kept private.

Dependency installation, Prisma validation/migration and live database/API integration require the user's local environment; see verification notes.
