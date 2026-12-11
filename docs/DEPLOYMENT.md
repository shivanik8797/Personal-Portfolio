# Deployment and environment setup

## 1. Local environment

Use Node.js 22 and a separate Neon PostgreSQL project. Never reuse a database belonging to another application. Copy `.env.example` to `.env` only if the file does not already exist. Backend environment example (placeholders only):

```dotenv
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require"
JWT_SECRET="REPLACE_WITH_A_RANDOM_SECRET"
ADMIN_EMAIL="YOUR_ADMIN_EMAIL"
ADMIN_PASSWORD="YOUR_UNIQUE_STRONG_PASSWORD"
FRONTEND_ORIGINS="http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173"
TRUST_PROXY=0
```

Use the direct Neon connection URL, retaining required SSL parameters. Generate a new JWT secret with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`. The backend requires a JWT secret of at least 48 characters; use a unique admin password of 12–128 characters. Never share or commit real values. The frontend needs only `VITE_API_URL=http://localhost:5000/api`.

From the backend folder, run `npm install`, `npm run generate`, `npm run check`, `npm test`, `npm run db:deploy`, `npm run db:seed` and `npm run dev`. From the frontend folder, run `npm install`, `npm run check:content`, `npm run build` and `npm run dev`. If npm warns that Prisma install scripts were blocked, review and approve only the required trusted Prisma packages, then regenerate the client.

## 2. Pre-deployment security

From the repository root:

```powershell
git status
git check-ignore backend/.env frontend/.env
git ls-files -- backend/.env frontend/.env
git log --all -- backend/.env frontend/.env
```

The tracked-files and history commands should produce no output for these secret files. This check covers those paths only, not every possible secret. `.gitignore` does not remove previously tracked files or clean Git history. If a credential has been exposed, rotate it before release; reset the admin password in the database and replace the JWT secret. Inspect public screenshots and resume for unintended private data. Never add real credentials to deployment documentation.

## 3. Render backend (planned)

Create a separate Node web service for the Personal-Portfolio repository, branch `main`. Use root directory `backend`.

- Build command: `npm install && npm run generate && npm run db:deploy`.
- Start command: `npm start`.
- Health check path: `/api/health`.
- Runtime: Node.js 22 (set explicitly if necessary).
- Environment: `NODE_ENV=production`, `DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` if needed for maintenance, `FRONTEND_ORIGINS`, `TRUST_PROXY`.

Use the hosting-provided port; do not force local port 5000 in production. Set exact allowed HTTPS frontend origins without trailing slash. If the frontend address is not yet known, use a temporary reserved HTTPS origin, then replace it with the actual Vercel origin and restart the backend. Configure `TRUST_PROXY` for the verified proxy topology (1 only if exactly one trusted proxy hop). Seed the intended database once from a trusted local terminal before exposing the application; never reset a database to deploy. The build migration must target the intended portfolio database. Check the deployed `/api/health` and `/api/portfolio` responses.

## 4. Vercel frontend (planned)

Import the same repository as a separate Vercel project. Select root directory `frontend`, Vite framework, `npm run build` and output directory `dist`. Set `VITE_API_URL` to the actual Render HTTPS service URL with `/api` appended. The included `vercel.json` handles SPA navigation. Do not put backend secrets in `VITE_` variables. Deploy and then set Render's `FRONTEND_ORIGINS` to the exact public Vercel origin. Redeploy/restart after configuration changes as needed.

## 5. Release checks

- Health endpoint shows database connected; portfolio API returns correct content and order.
- Admin routes reject unauthenticated requests; correct login works.
- Contact form persists a test message and admin can read/delete it.
- Admin CRUD changes persist and public data refreshes; revert test edits.
- Resume and screenshots load, project links work, theme and mobile navigation work.
- Review resume accuracy, sitemap, canonical URL and social metadata after the public domain is known.
- Test browser accessibility and performance on the production build. Remove test records.

Hosting interfaces, plans and limits may change; confirm them in the provider dashboard. Free services may have cold starts or usage limits. No live deployment or test result is asserted by these instructions.
