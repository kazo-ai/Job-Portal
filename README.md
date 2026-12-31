<div align="center">
  <img src="frontend/public/mark.svg" width="56" alt="Workline mark" />
  <h1>Workline — Careers & Recruitment</h1>
  <p><strong>Find the work that fits.</strong></p>
  <p>A full-stack career platform connecting job seekers and recruiters through an original, copper-accented interface.</p>
  <p><a href="https://job-portal-l5rm.onrender.com/"><strong>Explore Workline ↗</strong></a></p>
</div>

![Original Workline career-index hero artwork in graphite and copper](frontend/public/workline-index.jpg)

*The original career-index artwork used on the current Workline landing page.*

## Product overview

Workline combines job discovery, candidate applications and recruiter workflows in a MERN application. Its visual system pairs graphite, ivory, muted sage and copper with tactile artwork, animated field switching, accessible navigation and responsive layouts.

| Job seekers | Recruiters |
| --- | --- |
| Create an account and manage a profile | Register and manage companies |
| Search roles by title, skill, company or location | Create and manage job postings |
| Filter by location and job type; sort by date or salary | View candidates and application details |
| Bookmark roles locally and open job details | Review applicants through the existing management workflow |
| Apply to jobs and track applications | Manage recruiter-specific account features |

Live job data and protected workflows require authentication; the public landing page does not invent listings, employers or statistics. The Render service may take time to wake up after inactivity.

## Technology

| Layer | Tools |
| --- | --- |
| Frontend | React, Vite, React Router, Tailwind CSS |
| Design & motion | Framer Motion, Radix UI, Lucide, Three.js |
| State & networking | Redux Toolkit, Redux Persist, Axios |
| Backend | Node.js, Express, MongoDB, Mongoose |
| Authentication & files | JWT, bcrypt, cookies, Multer, Cloudinary |
| Hosting | Render (Express serves the Vite production build) |

## Architecture

```mermaid
flowchart LR
  U[Job seeker / recruiter] --> F[React application]
  F -->|REST API + cookies| A[Express API]
  A -->|Mongoose| D[(MongoDB)]
  A -->|Media uploads| C[Cloudinary]
```

The server exposes user, company, job and application routes under `/api/v1`. Saved roles are stored in the browser; persisted profiles and application records use the backend.

## Run locally

Install a supported Node.js version (Node 22 recommended) and configure a MongoDB database and Cloudinary account for upload features.

```bash
git clone https://github.com/kazo-ai/Job-Portal.git
cd Job-Portal
npm install
npm install --prefix frontend
```

Create a root `.env` file using your own configuration (placeholders only):

```dotenv
PORT=3000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_secure_jwt_secret
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

Create `frontend/.env.local` for a same-origin local production build:

```dotenv
VITE_API_BASE=http://localhost:3000
```

Then build the frontend and start Express from the repository root:

```bash
npm run build --prefix frontend
npm run dev
```

Open <http://localhost:3000/>. The production frontend defaults to the Render API if `VITE_API_BASE` is omitted. For a separate Vite development server, configure the backend CORS origin and cookie behavior for your local frontend. Never commit `.env` files, real tokens or cloud credentials.

## Repository layout

```text
backend/
  controllers/   Account, company, job and application logic
  middlewares/    Authentication and upload handling
  models/         Mongoose schemas
  routes/         API routing
  utils/          Database and storage integrations
  index.js        Express server
frontend/
  public/         Branding and original artwork
  src/            UI, page components, state and API configuration
package.json      Root backend and production build commands
```

## Design decisions

Motion is concentrated in the landing experience and interactive feedback, with reduced-motion support. Recruiting interfaces remain practical: compact controls, clear information hierarchy, accessible components and familiar account flows. The frontend redesign works with the existing backend contracts.

---
Built by [Aindrayan Mitra (Kazo)](https://github.com/kazo-ai).
