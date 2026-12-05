# Divine India Homes — Website & Admin CMS

Built following the **Intrio** architectural & interior design theme (`#F0EBE5` linen, `#805231` bronze, `#34241C` deep espresso, sharp architectural geometry) with:

- **Frontend:** Next.js 16 (App Router) + Tailwind CSS (`frontend/`)
- **Backend & Auth:** Node.js + Express + MongoDB / Mongoose (`backend/`)
- **Media:** Native `<img>` rendering with automatic **Google Drive share link** parsing (no third-party image upload library required).

## Pages Implemented

1. **Home (`/`)**: Banner, Logo & Motto, About Us + Stats, Our Services, Softair, PMC, Testimonials, Latest Projects, Execution Sequence, Video Walkthrough, Contact Us, Footer.
2. **Services (`/services`)**: Integrated Interior (Softair) & PMC service catalog + Execution Sequence.
3. **Interior (`/interior`)**: Softair, About Us, Team, Projects, 3D & Work gallery with lightbox.
4. **PMC (`/pmc`)**: Project Management Consultancy overview & 4 pillars, Team, Projects, Images & Shots gallery with lightbox.
5. **Contact Us (`/contact`)**: Query Form (`Name*`, `Contact*`, `Email ID`, `Inquiry*` [PMC / Interior], `Message`) + Phone No., Email ID & Office Address.
6. **Admin Panel (`/admin` & `/admin/login`)**: Full CMS managing every section, Google Drive image/video links, projects, services, team, testimonials, 3D/site shots, inquiries, and password security.

## Setup & Running Locally

### 1. Start MongoDB
Ensure MongoDB is running locally on `mongodb://127.0.0.1:27017/divine_india_homes` (or set `MONGODB_URI` in `backend/.env`).

### 2. Configure Environment Variables
- `backend/.env` (copy from `backend/.env.example`)
- `frontend/.env.local` (copy from `frontend/.env.example`)

### 3. Install & Start
```bash
npm run install:all
npm run dev:backend
npm run dev:frontend
```

- Website: `http://localhost:3000`
- Admin Panel: `http://localhost:3000/admin/login`
- Backend Health: `http://localhost:5000/api/health`

### Default Seeded Admin Credentials
- **Email:** `admin@divineindiahomes.com` (from `ADMIN_EMAIL` in `backend/.env`)
- **Password:** `ChangeMe@2026!` (from `ADMIN_PASSWORD` in `backend/.env` — update immediately in `/admin` → Security)

## Google Drive Image Links
In the Admin Panel, upload your image to Google Drive, set **General Access → Anyone with the link (Viewer)**, copy the share link, and paste it directly into any image field. The system automatically extracts the Drive File ID and renders it with fallback handling.
