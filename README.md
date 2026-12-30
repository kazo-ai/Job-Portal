# JobPortal

A MERN career and recruitment portal built by Aindrayan Mitra (Kazo).

[Live application on Render](https://job-portal-l5rm.onrender.com/)

## What changed

- A cyberpunk-inspired graphite, coral, acid-yellow and cyan design system, with original scarlet anime cyberpunk artwork, a pointer- and scroll-responsive canvas layer, and compact angular controls. The visual centerpiece is generated original artwork, not copied from a game or Behance design.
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

IshanX One-Take (#4) inspired the short continuous pinned prologue, kinetic type, graded art, scroll-driven motion, and layered transitions. The app adapts that technique rather than forcing a long cinematic scroll film: search remains immediately available, normal navigation is retained, and on mobile the hero scrolls normally. Users can pause ambient animation. The original API and routing contracts are retained.
