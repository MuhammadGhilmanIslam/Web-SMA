<p align="center">
  <img src="docs/banner.png" alt="SMA Bina Bangsa Banner" width="100%" />
</p>

<h1 align="center">🏫 SMA Bina Bangsa — School Profile Website</h1>

<p align="center">
  <strong>A modern, full-featured, and responsive school website — built with cutting-edge technologies.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2-000000?style=for-the-badge&logo=next.js&logoColor=white" />
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Prisma-5.22-2D3748?style=for-the-badge&logo=prisma&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PWA-Supported-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white" />
  <img src="https://img.shields.io/badge/i18n-ID_|_EN-green?style=for-the-badge&logo=google-translate&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" />
</p>

---

## 📸 Preview

<p align="center">
  <img src="docs/screenshots/homepage.png" alt="Homepage Preview" width="80%" style="border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.15);" />
</p>

<p align="center"><em>✨ Homepage — Hero Section, Statistics, and Featured Programs</em></p>

<p align="center">
  <img src="docs/screenshots/admin-dashboard.png" alt="Admin Dashboard Preview" width="80%" style="border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.15);" />
</p>

<p align="center"><em>📊 Admin Panel — Dashboard, Charts, and Content Management</em></p>

---

## ✨ Key Features

### 🌐 Public Pages
| Page | Description |
|------|-------------|
| **Homepage** | Animated hero section, school statistics, featured programs, latest news, gallery, testimonials, PPDB countdown |
| **School Profile** | History, identity, timeline, and facilities overview |
| **Vision & Mission** | Elegant display with interactive core values |
| **Organization** | Visual org chart with staff photos |
| **Teachers & Staff** | Faculty directory with search & filtering |
| **Facilities** | Facility grid with photo lightbox |
| **Gallery** | Masonry grid + category filter + lightbox |
| **News** | News portal with pagination, search, and category filter |
| **News Detail** | SSG for SEO, social sharing, related articles |
| **Achievements** | Achievement showcase with level filter, category, and color badges |
| **Academics** | Curriculum, extracurriculars, class schedules |
| **PPDB (Admissions)** | Registration form + countdown timer + auto registration number |
| **Contact** | Google Maps embed, contact info, message form, WhatsApp CTA |
| **Global Search** | Full-site search (Ctrl+K) with real-time categorized results |
| **404 & Offline** | Custom error and offline pages with school branding |

### 🔧 Admin Panel (`/admin`)
| Module | Features |
|--------|----------|
| **Dashboard** | Real-time stats, Recharts graphs, recent registrations table |
| **News** | Full CRUD + TipTap rich text editor + image upload |
| **Gallery** | Photo CRUD with grid view + modal |
| **Teachers & Staff** | Teacher/staff data management + type filter |
| **PPDB** | Manage applicants, update status, export to Excel |
| **Students** | Complete student data, Excel import, bulk grade promotion |
| **Schedule** | Visual schedule grid, conflict detection, batch update |
| **Attendance** | Daily input per class, monthly recap, statistics |
| **Achievements** | Achievement CRUD + auto level badges |
| **Facilities** | Facility CRUD + table/grid toggle view |
| **Announcements** | Create announcements + target audience + WhatsApp blast |
| **Inbox** | Messages from contact form, read/unread, delete |
| **Settings** | School configuration + feature toggles |

### 👨‍🎓 Student Portal (`/portal`)
| Feature | Description |
|---------|-------------|
| **Dashboard** | Personal info summary, today's schedule, attendance |
| **Grades** | View grades per semester + progress chart |
| **Attendance** | Attendance recap + percentage + monthly detail |
| **Billing** | Tuition fee status + payment history |
| **Announcements** | Announcement list + real-time notifications (SSE) |

---

## 🛠️ Tech Stack

<table>
<tr>
  <td align="center" width="120"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" width="40" /><br /><b>Next.js 16</b><br /><sub>App Router</sub></td>
  <td align="center" width="120"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="40" /><br /><b>React 19</b><br /><sub>Server + Client</sub></td>
  <td align="center" width="120"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="40" /><br /><b>TypeScript</b><br /><sub>Type Safety</sub></td>
  <td align="center" width="120"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" width="40" /><br /><b>Tailwind 4</b><br /><sub>Styling</sub></td>
  <td align="center" width="120"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" width="40" /><br /><b>PostgreSQL</b><br /><sub>Database</sub></td>
</tr>
</table>

| Library | Purpose |
|---------|---------|
| **Prisma 5.22** | ORM & database management |
| **NextAuth.js v4** | Authentication (JWT) |
| **React Hook Form + Zod** | Form validation |
| **TipTap** | Rich text editor (admin) |
| **Framer Motion** | Animations & transitions |
| **Recharts** | Dashboard charts |
| **Lucide React** | SVG icons |
| **SheetJS (xlsx)** | Excel export/import |
| **next-intl** | Internationalization (ID / EN) |
| **next-pwa** | Progressive Web App support |

---

## 📁 Project Structure

```
web-sma/
├── 📂 app/
│   ├── page.tsx                  # Homepage
│   ├── profil/                   # Profile, Vision & Mission, Org Structure
│   ├── guru-staf/                # Teachers & Staff Directory
│   ├── fasilitas/                # School Facilities
│   ├── galeri/                   # Photo Gallery
│   ├── berita/                   # News List & Detail (SSG)
│   ├── prestasi/                 # Achievements Showcase
│   ├── akademik/                 # Curriculum, Extracurriculars, Schedule
│   ├── ppdb/                     # Online Admissions
│   ├── kontak/                   # Contact Page
│   ├── search/                   # Search Results
│   ├── offline/                  # Offline Page (PWA)
│   ├── admin/                    # 🔒 Admin Panel (all CRUD)
│   ├── portal/                   # 🔒 Student Portal
│   └── api/                      # API Routes
├── 📂 components/                # UI Components (Navbar, Footer, etc.)
├── 📂 lib/                       # db.ts, auth.ts
├── 📂 prisma/                    # schema.prisma, seed.ts
├── 📂 messages/                  # i18n Translations (id.json, en.json)
├── 📂 i18n/                      # next-intl configuration
├── 📂 public/                    # Static assets, manifest.json
├── 📂 docs/                      # Screenshots & documentation
├── middleware.ts                  # Route protection
├── next.config.mjs               # Next.js + PWA + i18n config
└── .env.example                  # Environment variables template
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- [PostgreSQL](https://www.postgresql.org/) (local or cloud: [Neon](https://neon.tech) / [Supabase](https://supabase.com))
- [Git](https://git-scm.com/)

### Installation

```bash
# 1️⃣ Clone the repository
git clone https://github.com/MuhammadGhilmanIslam/Web-SMA.git
cd Web-SMA

# 2️⃣ Install dependencies
npm install

# 3️⃣ Set up environment variables
cp .env.example .env
# Then edit the .env file with your credentials (see guide below)

# 4️⃣ Push schema to database & generate Prisma client
npx prisma db push
npx prisma generate

# 5️⃣ Seed the database with sample data
npx prisma db seed

# 6️⃣ Start the development server
npm run dev
```

Open **http://localhost:3000** to view the website! 🎉

---

## 🔐 Environment Variables

Create a `.env` file in the root directory (never push this to GitHub!):

```env
# ═══════════════════════════════════════
# DATABASE — Use Neon/Supabase PostgreSQL
# ═══════════════════════════════════════
DATABASE_URL="postgresql://user:password@host:5432/database_name"

# ═══════════════════════════════════════
# NEXTAUTH — For admin & portal authentication
# ═══════════════════════════════════════
NEXTAUTH_SECRET="generate-a-random-long-string-here"
NEXTAUTH_URL="http://localhost:3000"

# ═══════════════════════════════════════
# CLOUDINARY — For image uploads (optional)
# ═══════════════════════════════════════
CLOUDINARY_URL="cloudinary://key:secret@cloud_name"

# ═══════════════════════════════════════
# FONNTE — For WhatsApp notifications (optional)
# ═══════════════════════════════════════
FONNTE_TOKEN="your-token-from-fonnte.com"
```

> 💡 **Tip:** Generate `NEXTAUTH_SECRET` by running: `openssl rand -base64 32`

---

## 🔑 Default Credentials

After running `npx prisma db seed`:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@smabinabangsa.sch.id` | `admin123` |

---

## 🌍 Internationalization (i18n)

The website supports **Bahasa Indonesia** and **English**.

- Translation files: `/messages/id.json` and `/messages/en.json`
- Switch languages via the **ID | EN** toggle in the Navbar
- Preference is saved in browser cookies
- To add a new language: create a new file (e.g. `es.json`) and add all existing keys

---

## 📱 Progressive Web App (PWA)

The website can be installed as a native app on smartphones and desktops:

1. Open the website in Chrome on mobile
2. Wait 30 seconds → an "Install Now" banner will appear
3. Or tap the browser menu → "Add to Home Screen"

**How to test PWA in Chrome DevTools:**
1. Open DevTools (F12) → **Application** tab
2. Check **Manifest** → ensure data is loaded correctly
3. Check **Service Workers** → tick "Offline" → refresh the page

---

## 🌐 Deploy to Vercel

```bash
# 1️⃣ Push to GitHub (see tutorial below)

# 2️⃣ Go to https://vercel.com and import your repository

# 3️⃣ Set environment variables in Vercel Dashboard:
#    - DATABASE_URL
#    - NEXTAUTH_SECRET
#    - NEXTAUTH_URL (change to your production domain)

# 4️⃣ Deploy! Vercel will auto-build on every push to main
```

---

## 📤 How to Push to GitHub

### First Time (Fresh Push)

```bash
# 1. Navigate to the project folder
cd "e:\Project Kuliah\Sekolah\web-sma"

# 2. Initialize Git
git init

# 3. Add all files
git add .

# 4. Create the first commit
git commit -m "🎉 Initial commit: SMA Bina Bangsa School Website"

# 5. Set the main branch
git branch -M main

# 6. Connect to the GitHub repository
git remote add origin https://github.com/MuhammadGhilmanIslam/Web-SMA.git

# 7. Push!
git push -u origin main
```

### Pushing Future Changes

```bash
git add .
git commit -m "✨ brief description of changes"
git push
```

---

## ✅ Deployment Checklist

- [ ] All environment variables in `.env` are filled correctly
- [ ] `npx prisma db push` runs successfully
- [ ] `npx prisma db seed` runs successfully
- [ ] `npm run build` completes without errors
- [ ] Replace placeholder logos in `/public` with actual school logo
- [ ] Generate PWA icons at [realfavicongenerator.net](https://realfavicongenerator.net) → place in `/public/icons/`
- [ ] Test PWA in Chrome DevTools → Application → Service Workers
- [ ] Update `/messages/id.json` content with real school data
- [ ] Set production domain in `NEXTAUTH_URL` on Vercel

---

## 📄 License

This project was created for educational purposes.

---

<p align="center">
  <b>Built with ❤️ using Next.js, Tailwind CSS, and Prisma</b>
</p>

<p align="center">
  <a href="https://github.com/MuhammadGhilmanIslam/Web-SMA">
    <img src="https://img.shields.io/badge/⭐_Star_This_Repo-171515?style=for-the-badge&logo=github&logoColor=white" />
  </a>
</p>
