<div align="center">

# oaziz.cc

**Personal portfolio of Azizbek Aslanov: full-stack developer and product designer.**

I design in Figma, then build real-time web apps with Next.js, Node.js, Socket.IO and Supabase.

[![Live site](https://img.shields.io/badge/Live-oaziz.cc-000000?style=for-the-badge&logo=googlechrome&logoColor=white)](https://oaziz.cc)
[![GitHub](https://img.shields.io/badge/GitHub-itsaslanov-181717?style=for-the-badge&logo=github)](https://github.com/itsaslanov)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-itsaslanov-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/itsaslanov)
[![Instagram](https://img.shields.io/badge/Instagram-oaziz.cc-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/oaziz.cc)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

</div>

---

## About this project

This is more than a static landing page. It's a small full-stack app: the public site reads all of its content from a Postgres database, and a private admin dashboard lets me edit projects, experience and images without changing any code.

I designed it, built it and deployed it myself.

## Highlights

- **Bilingual (English / 한국어).** Every piece of content is stored per locale, and visitors switch languages with one click.
- **Content managed from a database.** Projects, experience, profile text and social links all come from Supabase (Postgres), not from hard-coded files.
- **Private admin dashboard.** Pages at `/admin` let me create, edit and delete projects and experience entries, protected by Supabase Auth and an admin-only database check.
- **Image uploads.** Project images go straight to Supabase Storage from the dashboard.
- **Live GitHub activity.** A server route pulls my contribution graph from the GitHub API and shows it on the site.
- **Detailed project pages.** Each project has a featured card, a category, a URL slug and a detail view.
- **Polished motion.** An intro loader, a top progress bar, Framer Motion transitions and a back-to-top button.
- **Secure by default.** Row Level Security on every table: visitors can read only published content, and only the admin can write.

## Tech stack

| Layer      | Tools                                                        |
| ---------- | ------------------------------------------------------------ |
| Frontend   | Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion |
| Backend    | Next.js Route Handlers (REST API for public data and admin)  |
| Data       | Supabase: Postgres, Auth, Storage, Row Level Security        |
| Deployment | Netlify (`@netlify/plugin-nextjs`)                           |
| Design     | Figma                                                        |

## Project structure

```
portfolio/
├── app/
│   ├── page.js              # Public portfolio page
│   ├── components/          # Hero, work, experience, featured project, footer...
│   ├── admin/               # Admin dashboard (works, experiences)
│   ├── api/
│   │   ├── public-data/     # Published content for the site
│   │   ├── admin/           # Authenticated CRUD and image upload
│   │   └── github-contributions/
│   ├── context/             # Language, loader and portfolio data providers
│   └── utils/
├── lib/supabase/            # Browser and server Supabase clients
└── supabase/                # SQL schema, seed data and migrations
```

## Run it locally

```bash
cd portfolio
npm install
npm run dev
```

Then open <http://localhost:3000>.

### Environment variables

Create `portfolio/.env.local`:

| Variable                               | Purpose                                         |
| -------------------------------------- | ----------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | Your Supabase project URL                       |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (anon) key                 |
| `GITHUB_USERNAME`                      | GitHub user for the contribution graph (optional) |
| `GITHUB_TOKEN`                         | Raises the GitHub API rate limit (optional)     |

### Database

1. In Supabase, create an auth user for the admin account.
2. Set `admin_email` near the bottom of `supabase/schema.sql` to that user's email.
3. Run `supabase/schema.sql` in the SQL Editor. It creates the tables, security policies and seed data.

### Checks

```bash
npm run lint
npm run build
```

## Get in touch

I'm open to full-stack and frontend roles, and to freelance work.

- 🌐 [oaziz.cc](https://oaziz.cc)
- 💼 [LinkedIn](https://www.linkedin.com/in/itsaslanov)
- 📷 [Instagram @oaziz.cc](https://www.instagram.com/oaziz.cc)

<div align="center">

<sub>Designed and built by Azizbek Aslanov · Busan, South Korea</sub>

</div>
