# Shivani Kumari — Personal Portfolio / Frontend

A React + Vite frontend with Immersive Cinematic Editorial V2 styling, Obsidian Lavender colors, a portrait-led hero and cinematic product layouts, a lazy-loaded 3D workspace, dark/light modes, live GitHub repositories, project details, resume, contact, and an API-connected private admin interface.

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

The complete personalized content is in `src/data/personal-content.json`. Included: six major projects in this order: SmartStock AI, BillBuddy, Artisan AI, Crisis Connect, AgriNexus and GlitchLens AI, 31 actual project screenshots across four projects, 20 distinct certificate images, a selected portrait and the latest public resume copy. Screenshots have been cropped and visible contact information and precise coordinates masked. Inspect the public assets before publishing. The latest resume lists Class 12 as 78%, which differs from an earlier 74.3% value; confirm before publishing. Crisis Connect is a locally demonstrated prototype, with no source or live URL supplied. AgriNexus and GlitchLens AI use illustrative project graphics rather than invented screenshots. The GitHub contribution history is linked to GitHub, not reproduced as a heatmap. The live GitHub repository list is fetched separately from the curated showcase.

The backend must seed its data from `src/data/personal-content.json` to preserve the project order and gallery fields. The API contract includes `displayOrder`, `ownership` and `screenshots`. `src/data/project-captions.json` provides descriptive captions for the included images.

## Backend integration

See `API_CONTRACT.md` in this directory. The login page is at `/admin/login`. The frontend intentionally has no mock credentials or fake successful writes. Login, contact delivery, admin CRUD and analytics depend on a functioning server. Admin sessions are held in memory and require sign-in after reload. Public data is refreshed after successful admin changes. Analytics are off by default; the footer allows visitors to opt in. No backend credentials are needed for the frontend.

## Deployment

Use Vercel with root directory `frontend`, build command `npm run build`, output `dist`, and `VITE_API_URL` set to the deployed backend API base including `/api`. The included rewrite supports direct navigation to nested SPA routes. Before going live, replace the empty sitemap with actual deployed public URLs; add a real social preview image and canonical URL after the domain is known. Test contact, login, admin writes, accessibility, mobile behavior and the production build before publishing.

## Source verification

The consolidated source and all local public asset paths have been checked. Dependency installation, production bundling, browser rendering, and accessibility/performance testing must be completed locally. The design rating remains an unverified quality target. Review the public screenshots and resume for privacy before committing to a public repository.

## V2 design and review

The public homepage now places a real portrait and a lazy 3D workspace in the hero, followed by live counts from the content data, a project-first showcase, and editorial biography. Six project identities use real images or explicitly labeled concept graphics. Skills use local text marks rather than remote logo dependencies. Reduced-motion preferences and small-screen fallbacks avoid unnecessary 3D work. The 3D model is a procedural laptop, not a photorealistic external asset. Existing routes, admin functions and API contract are retained.

Local acceptance: run the production build, check widths of 360, 768 and 1440 pixels in both themes; test keyboard focus, gallery dialogs, mobile navigation, resume download, project links and contact error/success behavior with the backend connected. Run Lighthouse in the production preview, aiming for performance 90+, accessibility 95+ and SEO 95+. These are targets, not achieved test results.
