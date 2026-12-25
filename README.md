# 3D Developer Portfolio — Nuxt 3, Vue 3, Three.js, Laravel 12, Filament 5 & MySQL 8

A production-ready, fully decoupled developer portfolio platform pairing an interactive **Nuxt 3 SSR + Vue 3 + TypeScript + Three.js + GSAP** public frontend with a **Laravel 12 RESTful API**, **Filament 5 CMS** admin dashboard, **MySQL 8.0** relational database, and **Redis** versioned caching.

Every public section—profile, hero typography and 3D mode, biography, skills, work experience, projects, multi-image galleries, services, education, certifications, testimonials, social links, contact details, and SEO metadata—is managed dynamically from `/admin` without touching source code.

---

## Architecture Overview

```text
/Portfolio
├── docker-compose.yml            # Dedicated MySQL 8.0 (3316) & Redis (6380) services
├── docker/mysql/init.sql         # Provisions `portfolio` and `portfolio_testing` databases
├── backend/                      # Laravel 12 API + Filament 5 CMS
│   ├── app/Filament/             # 16 CMS Resources + 2 Dashboard Widgets
│   ├── app/Http/Controllers/Api/V1/
│   ├── app/Http/Requests/Api/V1/
│   ├── app/Http/Resources/Api/V1/
│   ├── app/Models/               # 18 normalized Eloquent models + strict N+1 protection
│   ├── app/Observers/            # Automatic Redis cache invalidation on CMS mutations
│   ├── app/Policies/             # Admin-only authorization for Filament resources
│   ├── app/Support/PortfolioCache.php
│   ├── database/migrations/      # 18 portfolio tables + Laravel framework tables
│   ├── database/seeders/         # AdminUserSeeder + authentic PortfolioContentSeeder
│   └── tests/Feature/            # MySQL-backed API, Contact security & Filament CRUD tests
└── frontend/                     # Nuxt 3 SSR + Vue 3 + TypeScript + Tailwind + Three.js + GSAP
    ├── assets/css/main.css       # Obsidian dark-mode design system & glassmorphism utilities
    ├── components/
    │   ├── layout/               # Sticky Navbar, Mobile Drawer, Footer
    │   ├── projects/             # 3D-tilt ProjectCard, Lightbox ProjectGallery
    │   ├── sections/             # Hero, About, Skills, Experience, Projects, Services, Education, Testimonials, Contact
    │   ├── three/                # Lazy-loaded Three.js HeroArchitectureCanvas, AmbientTopologyCanvas & Static Fallback
    │   └── ui/                   # IconRenderer, SectionHeader, TiltCard, SkeletonBlock
    ├── composables/              # Typed SSR-safe API composables (useProfile, useProjects, useContact, etc.)
    ├── pages/                    # `/`, `/projects`, `/projects/[slug]`
    ├── server/routes/            # Dynamic `/sitemap.xml` and `/robots.txt`
    ├── stores/                   # Pinia UI navigation state
    ├── types/portfolio.ts        # Full API TypeScript contracts
    └── tests/                    # Vitest unit & component tests
```

---

## Technology Stack

### Frontend (`/frontend`)
- **Nuxt 3 (SSR)** & **Vue 3** with strict **TypeScript**
- **Vite** with manual chunk splitting for `three` and `gsap`
- **Tailwind CSS** + `@tailwindcss/typography`
- **Pinia** for shared UI navigation state
- **Three.js** for lazy-loaded interactive 3D architecture scenes (with WebGL detection, off-screen `IntersectionObserver` pausing, full GPU disposal, and `prefers-reduced-motion` static fallback)
- **GSAP + ScrollTrigger** for entrance and scroll-triggered choreography
- **Lucide Icons** (`lucide-vue-next`)
- **Vitest** + `@vue/test-utils`

### Backend (`/backend`)
- **PHP 8.3+** (`intl`, `pdo_mysql`, `gd`, `zip`, `bcmath`, `mbstring`)
- **Laravel 12** RESTful versioned API (`/api/v1/*`)
- **Filament 5** Admin Panel (`/admin`)
- **MySQL 8.0** (normalized schema with foreign keys, composite indexes, soft deletes)
- **Redis** (`predis/predis`) with versioned cache keys & automatic Eloquent observer invalidation
- **Laravel Storage** (`public` disk) for profile photos, CV PDFs, project covers, screenshots, and Open Graph images

---

## RESTful API Endpoints (`/api/v1`)

All public portfolio endpoints are read-only except `POST /api/v1/contact`.

| Method | Endpoint | Features |
|---|---|---|
| `GET` | `/api/v1/profile` | Developer identity, availability, avatar & CV URL |
| `GET` | `/api/v1/site-settings` | Global branding, contact info, section & 3D toggles |
| `GET` | `/api/v1/hero` | Active hero copy, CTAs, 3D scene mode & accent color |
| `GET` | `/api/v1/about` | Rich biography, career background, philosophy, strengths, interests |
| `GET` | `/api/v1/skills` | Filterable by `category`, `featured`; returns category metadata |
| `GET` | `/api/v1/experiences` | Ordered published work timeline |
| `GET` | `/api/v1/projects` | Published only; paginated (`per_page`, `page`), filterable (`category`, `featured`, `search`, `sort`) |
| `GET` | `/api/v1/projects/{slug}` | Published only; eager-loads `categories` & ordered `images` (returns `404` when draft) |
| `GET` | `/api/v1/project-categories` | Active categories with published project counts |
| `GET` | `/api/v1/services` | Published engineering services & deliverables |
| `GET` | `/api/v1/educations` | Published academic background |
| `GET` | `/api/v1/certifications` | Published verified certifications |
| `GET` | `/api/v1/testimonials` | Published real testimonials (empty by default—no fake quotes seeded) |
| `GET` | `/api/v1/social-links` | Published social profiles |
| `GET` | `/api/v1/seo` / `/api/v1/seo/{pageKey}` | Dynamic page metadata (`home`, `projects`, `default`) |
| `POST` | `/api/v1/contact` | Form Request validation, honeypot & timing spam protection, `5 req/min` IP rate limit |

---

## Local Development Setup

### 1. Start MySQL 8.0 & Redis

```bash
docker compose up -d --wait
```

This starts:
- **MySQL 8.0** on `127.0.0.1:3316` (databases: `portfolio`, `portfolio_testing`)
- **Redis** on `127.0.0.1:6380`

> To use an existing local MySQL/Redis server instead of Docker, update `DB_*` and `REDIS_*` inside `backend/.env`.

### 2. Configure & Run Laravel Backend + Filament CMS

```bash
cd backend
cp .env.example .env
php8.3 /usr/local/bin/composer install
php8.3 artisan key:generate
php8.3 artisan storage:link
php8.3 artisan migrate --seed
php8.3 artisan serve --host=127.0.0.1 --port=8000
```

- **Laravel API Base:** `http://localhost:8000/api/v1`
- **Filament Admin Panel:** `http://localhost:8000/admin`

### 3. Configure & Run Nuxt 3 Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

- **Public Portfolio Website:** `http://localhost:3010`
- **Dynamic Sitemap:** `http://localhost:3010/sitemap.xml`
- **Robots:** `http://localhost:3010/robots.txt`

---

## Admin Account Setup (`/admin`)

The `AdminUserSeeder` creates an administrator account from `backend/.env`:

```env
ADMIN_DEFAULT_NAME="Portfolio Admin"
ADMIN_DEFAULT_EMAIL="admin@portfolio.local"
ADMIN_DEFAULT_PASSWORD="ChangeMeStrongPassword123!"
```

1. Open `http://localhost:8000/admin/login`.
2. Sign in with the configured credentials (change the password immediately in any shared or production environment).
3. To create or promote another admin user via CLI:

```bash
cd backend
php8.3 artisan tinker --execute="App\Models\User::updateOrCreate(['email' => 'you@yourdomain.com'], ['name' => 'Your Name', 'password' => bcrypt('StrongUniquePassword!'), 'is_admin' => true]);"
```

Non-admin users (`is_admin = false`) receive HTTP `403 Forbidden` when attempting to access `/admin`.

### Customizing Your Content
- Seeded content strictly reflects your PHP/Laravel backend profile without fabricating company names, achievements, certifications, or client testimonials.
- Update placeholder labels (such as your name, location, organization names, real project screenshots, CV PDF, and any real testimonials or certifications) directly in **Filament Admin (`/admin`)**.
- Every save in Filament immediately invalidates the relevant Redis cache group so Nuxt reflects changes right away.

---

## Environment Variable Reference

### Backend (`backend/.env.example`)
| Variable | Description | Default |
|---|---|---|
| `APP_URL` | Backend public URL (used to generate public media URLs) | `http://localhost:8000` |
| `FRONTEND_URL` | Public Nuxt site URL | `http://localhost:3010` |
| `CORS_ALLOWED_ORIGINS` | Comma-separated allowed CORS origins | `http://localhost:3010,http://127.0.0.1:3010` |
| `DB_*` | MySQL 8 connection details | `127.0.0.1:3316` / `portfolio` |
| `CACHE_STORE` / `REDIS_*` | Redis caching via Predis | `redis` / `127.0.0.1:6380` |
| `PORTFOLIO_CACHE_TTL` | API cache TTL in seconds | `300` |
| `ADMIN_DEFAULT_*` | Initial seeded Filament administrator credentials | See `backend/.env.example` |

### Frontend (`frontend/.env.example`)
| Variable | Visibility | Description |
|---|---|---|
| `NUXT_PUBLIC_API_BASE` | Public (browser + SSR) | Laravel API v1 URL accessible to browsers |
| `NUXT_API_INTERNAL_BASE` | Private (SSR server only) | Internal Laravel API URL used during server-side rendering |
| `NUXT_PUBLIC_SITE_URL` | Public | Canonical site URL for SEO tags, `sitemap.xml`, and `robots.txt` |

---

## Running Automated Tests

### Backend Tests (PHPUnit against MySQL `portfolio_testing`)
```bash
cd backend
php8.3 artisan test
```

### Frontend Tests, Typecheck & Production Build
```bash
cd frontend
npm run typecheck
npm run test
npm run build
```

---

## Production Deployment Guide

### Backend (Laravel + Filament)
1. Set `APP_ENV=production`, `APP_DEBUG=false`, strong `APP_KEY`, real `APP_URL`, HTTPS `CORS_ALLOWED_ORIGINS`, production MySQL credentials, and Redis credentials in `backend/.env`.
2. Run:
   ```bash
   composer install --no-dev --optimize-autoloader
   php artisan migrate --force
   php artisan storage:link
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   php artisan filament:optimize
   ```
3. Serve `backend/public` behind Nginx + PHP-FPM 8.3 with HTTPS and upload limits matching your media needs (`client_max_body_size 15M`).
4. Restrict `/admin` further if desired (HTTPS-only cookies `SESSION_SECURE_COOKIE=true`, optional IP allowlist or VPN).

### Frontend (Nuxt 3 SSR)
1. Configure production `NUXT_PUBLIC_API_BASE`, `NUXT_API_INTERNAL_BASE`, and `NUXT_PUBLIC_SITE_URL`.
2. Build and run the Nitro Node server:
   ```bash
   npm ci
   npm run build
   PORT=3010 HOST=0.0.0.0 node .output/server/index.mjs
   ```
3. Reverse-proxy `https://yourdomain.com` to the Nitro server via Nginx or Caddy with HTTP/2 and Gzip/Brotli compression, and proxy `https://api.yourdomain.com` (or `/api` + `/admin` + `/storage`) to the Laravel Nginx upstream.
