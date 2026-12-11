# Shivani Kumari — Personal Portfolio / Frontend

A React + Vite frontend with Premium Interactive Editorial styling, Refined Lavender Intelligence colors, responsive bento layouts, a lazy-loaded 3D workspace, dark/light modes, live GitHub repositories, project details, resume, contact, and an API-connected private admin interface.

## Local setup (Windows PowerShell)

Use Node.js 22 LTS (recommended) or a supported newer LTS release and npm. From the project root:

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). The public site can run before the backend is built. Live GitHub data requires internet access. The local backend URL defaults to http://localhost:5000/api. Do not put secrets in VITE_ variables, since they are public in the frontend bundle.

```powershell
npm run build
npm run preview
```

## Personal content and assets

The owner's confirmed name, GitHub username and LinkedIn URL are included. The initial headline and bio are draft copy that can be edited in `src/data/portfolio.js` or the connected admin profile. No fictitious academic records, certificates, metrics, resume, or screenshots are bundled. Add verified files to:

- `public/images/profile/` — actual portrait, e.g. `profile.jpg`
- `public/images/projects/` — actual project screenshots
- `public/images/certificates/` — actual certificates
- `public/resume/` — actual resume PDF

Once the backend is connected, set the corresponding paths in Admin (e.g. `/images/profile/profile.jpg` and `/resume/resume.pdf`). For a quick local preview, set the profile fields in `src/data/portfolio.js`. The project cards show explicitly illustrative repository graphics until real screenshots are supplied. GitHub repository descriptions, primary languages, topics and stars come from the public GitHub API (first 100 recently updated repositories, excluding forks/archived repositories); rate limits and network errors are handled. When live data is unavailable, a minimal repository index based on previously identified names is displayed; confirm these links before publishing. The contribution history is linked to GitHub, not reproduced as a heatmap.

## Backend integration

See `API_CONTRACT.md` in this directory. The login page is at `/admin/login`. The frontend intentionally has no mock credentials or fake successful writes. Login, contact delivery, admin CRUD and analytics depend on a functioning server. Admin sessions are held in memory and require sign-in after reload. Public data is refreshed after successful admin changes. Analytics are off by default; the footer allows visitors to opt in. No backend credentials are needed for the frontend.

## Deployment

Use Vercel with root directory `frontend`, build command `npm run build`, output `dist`, and `VITE_API_URL` set to the deployed backend API base including `/api`. The included rewrite supports direct navigation to nested SPA routes. Before going live, replace the empty sitemap with actual deployed public URLs; add a real social preview image and canonical URL after the domain is known. Test contact, login, admin writes, accessibility, mobile behavior and the production build before publishing.

## Source verification

44 JavaScript/JSX files and three stylesheets were parsed successfully and local imports were checked. Dependency installation, production bundling, browser rendering and performance testing could not be completed in the creation environment because the npm registry was unreachable. Run the commands above locally. A design score of 9.5+ is a quality target, not a verified result.
