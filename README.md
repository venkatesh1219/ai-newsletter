# AI Toolkit Weekly — Newsletter Lead-Gen SaaS

A production-ready newsletter lead-generation SaaS built with **Next.js 15 (App Router)**. It collects verified subscribers through **double opt-in** email verification, delivers a lead magnet (*100 Free AI Tools + 500 ChatGPT Prompts + 50 AI Side-Hustle Ideas*), and includes a protected admin dashboard with referral tracking.

> Niche: AI Tools • Automation • Side Hustles • Digital Marketing

---

## ✨ Features

- **Premium landing page** — Hero, Benefits, Lead Magnet, Newsletter Preview, Testimonials, FAQ, CTA, Footer
- **Double opt-in flow** — signup → verification email → confirm → welcome email → unlock download
- **Referral system** — every subscriber gets a shareable referral code; referrals are tracked
- **Protected admin dashboard** — totals, verified count, conversion rate, recent signups, top referrers
- **Dark mode**, fully **mobile responsive**, **accessible** (semantic markup, ARIA, focus states)
- **SEO** — Metadata API, Open Graph (dynamic OG image), JSON-LD structured data, sitemap & robots
- **Animations** with Framer Motion, **Vercel Analytics** built in

## 🧱 Tech stack

| Layer       | Choice                                             |
| ----------- | -------------------------------------------------- |
| Framework   | Next.js 15 (App Router), React 19, TypeScript      |
| Styling     | Tailwind CSS, shadcn/ui, Framer Motion             |
| Backend     | Next.js Server Actions + Route Handlers            |
| Database    | PostgreSQL (Neon) via Prisma ORM                   |
| Email       | Resend                                             |
| Deploy      | Vercel                                             |
| Analytics   | Vercel Analytics                                   |

## 📁 Project structure

```
.
├── prisma/
│   ├── schema.prisma          # Subscriber model
│   └── seed.ts                # Sample subscribers for local dev
├── public/
│   └── downloads/             # Lead-magnet PDFs (replace with real assets)
├── src/
│   ├── actions/
│   │   └── subscribe.ts       # Server Action: validate + create + send verify email
│   ├── app/
│   │   ├── api/
│   │   │   ├── subscribe/route.ts   # JSON subscribe endpoint
│   │   │   └── verify/route.ts      # GET verify -> redirect
│   │   ├── admin/page.tsx           # Protected dashboard
│   │   ├── download/page.tsx        # Gated lead-magnet page
│   │   ├── privacy/ · terms/        # Legal pages
│   │   ├── thank-you/page.tsx       # Success + referral share
│   │   ├── verify/page.tsx          # Verifies token, redirects
│   │   ├── layout.tsx · page.tsx    # Root layout + landing page
│   │   ├── opengraph-image.tsx      # Dynamic OG image
│   │   ├── sitemap.ts · robots.ts   # SEO
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                 # shadcn/ui primitives
│   │   ├── sections/           # Landing-page sections
│   │   └── ...                 # navbar, footer, forms, theme, motion
│   ├── emails/                 # Verification + welcome HTML templates
│   ├── lib/                    # prisma, resend, tokens, validations, stats, utils
│   └── middleware.ts           # Basic-auth gate for /admin
├── .env.example
├── vercel.json
└── README.md
```

## 🚀 Getting started

### 1. Prerequisites

- Node.js 18.18+ (Node 22 recommended)
- A [Neon](https://neon.tech) PostgreSQL database
- A [Resend](https://resend.com) account + verified sending domain

### 2. Install

```bash
npm install
```

### 3. Configure environment

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

| Variable               | Description                                              |
| ---------------------- | -------------------------------------------------------- |
| `DATABASE_URL`         | Neon **pooled** connection string (runtime)              |
| `DIRECT_URL`           | Neon **direct** connection string (migrations)           |
| `RESEND_API_KEY`       | Resend API key                                           |
| `EMAIL_FROM`           | Verified sender, e.g. `AI Toolkit <hello@yourdomain.com>`|
| `EMAIL_REPLY_TO`       | (Optional) reply-to address                              |
| `NEXT_PUBLIC_APP_URL`  | Canonical base URL (e.g. `http://localhost:3000`)        |
| `NEXT_PUBLIC_SITE_NAME`| Display name of the newsletter                           |
| `ADMIN_USERNAME`       | Username for `/admin` basic auth                         |
| `ADMIN_PASSWORD`       | Password for `/admin` basic auth                         |

> Without `RESEND_API_KEY`, emails are logged to the console instead of sent — handy for local development.

### 4. Set up the database

```bash
npm run db:push      # push the Prisma schema to your database
npm run db:seed      # (optional) add sample subscribers
```

For versioned migrations instead of `db:push`:

```bash
npm run db:migrate   # create + apply a dev migration
```

### 5. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The admin dashboard is at `/admin` (use your `ADMIN_*` credentials).

## ✉️ Subscriber flow

1. User submits **name + email** on the landing page (`subscribeAction`).
2. A subscriber row is created with a unique **verification token** and **referral code**.
3. A **verification email** is sent via Resend.
4. User clicks the link → `/verify?token=...` marks them **verified**, clears the token, and sends the **welcome email**.
5. User is redirected to **`/thank-you`**, where the **lead-magnet download** is unlocked (`/download?code=...`).

## 🔌 API

`POST /api/subscribe`

```json
{ "name": "Ada Lovelace", "email": "ada@example.com", "referredBy": "AI7K3Q9P" }
```

Returns `201` on success, `422` on validation errors.

## 🛡️ Admin dashboard

`/admin` is protected by HTTP Basic Auth in [`src/middleware.ts`](src/middleware.ts) using `ADMIN_USERNAME` / `ADMIN_PASSWORD`. It shows total/verified subscribers, conversion rate, recent signups, and top referrers.

## ☁️ Deploy to Vercel

1. Push this repo to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Add all environment variables from `.env.example` in **Project → Settings → Environment Variables**.
4. Set `NEXT_PUBLIC_APP_URL` to your production domain.
5. Deploy. The build command (`prisma generate && prisma migrate deploy && next build`, see [`vercel.json`](vercel.json)) runs migrations automatically.

> Use Neon's **pooled** connection for `DATABASE_URL` and the **direct** connection for `DIRECT_URL` so migrations work in serverless.

## 📝 Replacing the lead magnet

The files in `public/downloads/` are lightweight placeholders. Replace them with your real PDFs (same filenames) before launch, or update the `href`s in [`src/app/download/page.tsx`](src/app/download/page.tsx).

## 📜 Scripts

| Script             | Description                          |
| ------------------ | ------------------------------------ |
| `npm run dev`      | Start the dev server                 |
| `npm run build`    | Generate Prisma client + build       |
| `npm run start`    | Start the production server          |
| `npm run lint`     | Run ESLint                           |
| `npm run db:push`  | Push schema to the database          |
| `npm run db:migrate` | Create & apply a dev migration     |
| `npm run db:deploy`| Apply migrations in production       |
| `npm run db:studio`| Open Prisma Studio                   |
| `npm run db:seed`  | Seed sample subscribers              |

## License

MIT
