# JobPortal

A MERN career and recruitment portal built by Aindrayan Mitra (Kazo).

[Live application on Render](https://job-portal-l5rm.onrender.com/)

## What changed

- A responsive midnight, ultraviolet and electric-mint visual system and an original Three.js chrome-knot hero with pointer and scroll-responsive motion.
- Search, browse, categories, real listing cards, role details, saved job markers, filters and clear empty/loading/sign-in/error states.
- Existing student login/signup, applications, profile, recruiter companies, posting and applicant-management routes preserved. Live listing access follows the existing server authentication requirement.
- No fabricated job listings or applicant counts. Saved job identifiers stay in the local browser.

## Run locally

The backend is unchanged. Install dependencies and configure the environment variables required by the existing Express/MongoDB and Cloudinary setup. Do not commit credentials.

```sh
npm install
npm install --prefix frontend
npm run build --prefix frontend
npm run dev
```

For frontend-only development, run `npm run dev --prefix frontend`. Set `VITE_API_BASE` to an appropriately configured API origin when needed. Production continues to use the existing Render API.

## Design approach

IshanX One-Take (#4) inspired the opening scene and cinematic type and layered transitions; Depth-Charge (#5) inspired the 3D sculpture and energetic landing layout. The interface remains a conventional usable application, with no pinned scroll-jacking. The original API and routing contracts are retained.
