# JobPortal

A MERN career and recruitment application built by Aindrayan Mitra (Kazo).

[Live application on Render](https://job-portal-l5rm.onrender.com/)

## Experience

- A warm graphite, copper, ivory and sage visual system with Geist and JetBrains Mono typography and original product-style career-index artwork.
- Accessible Radix UI navigation, animated career-field switching with Framer Motion, subtle CSS motion, and reduced-motion support.
- Search by role, company, skills or location. Filter by location and job type, sort by date or salary, and bookmark roles locally.
- Student account sign-in, role details, applications, profile and recruiter company/job/applicant management use the existing API contracts.
- Live listing access continues to require authentication on the existing server. The public homepage uses no invented job listings, statistics or employer testimonials.

## Run locally

Configure the existing backend's environment variables for MongoDB, authentication and Cloudinary. Do not commit secrets.

```sh
npm install
npm install --prefix frontend
npm run build --prefix frontend
npm run dev
```

For frontend-only development, use `npm run dev --prefix frontend` and configure `VITE_API_BASE` if needed. The production frontend defaults to the existing Render API.

## Design approach

The new UI adapts the original cinematic and tactile design ideas from the AgentMail design study and the Ishan One-Take / Depth-Charge approach into an original, practical recruitment workflow. Motion is concentrated in the search-index visual, field selector and interactive feedback.
