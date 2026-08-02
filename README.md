# Code Visualizer

Understand code. Don't just read it.

An educational platform that teaches programming through interactive
visualizations — live animations, an AI tutor, algorithm visualizers, generated
quizzes, and progress tracking.

## Tech stack

- **Next.js 16** (App Router, Server Components, Proxy)
- **TypeScript** (strict)
- **Tailwind CSS v4**
- **Framer Motion** (subtle, production-grade animations)
- **shadcn/ui** primitives (Button, Input, Card, Checkbox, Label, etc.)
- **React Hook Form + Zod** (validated, accessible forms)
- **Supabase Auth** (email/password, Google OAuth, GitHub OAuth, email
  verification, password reset)

## Getting started

```bash
npm install
cp .env.local.example .env.local   # add your Supabase keys
npm run dev
```

Open http://localhost:3000.

### Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Copy `Project URL` and `anon` key into `.env.local`.
3. In **Authentication → Providers**, enable *Email* and (optionally) *Google*
   and *GitHub*.
4. In **Authentication → URL Configuration**, set:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/auth/callback`

Without keys, every page still renders; auth actions show a clear
"Supabase is not configured" message instead of failing silently.

## Pages

| Route                  | Description                                    |
| ---------------------- | ---------------------------------------------- |
| `/`                    | Landing page with live algorithm demo          |
| `/login`               | Split-layout sign in (email + OAuth)           |
| `/register`            | Account creation with password strength        |
| `/forgot-password`     | Password reset request + success state         |
| `/verify-email`        | Email confirmation with resend cooldown        |
| `/update-password`     | New password form (reached via reset link)     |
| `/dashboard`           | Protected: progress, streak, lessons           |
| `/docs`                | Product documentation                          |
| `/auth/callback`       | OAuth / email-link code exchange               |

## Auth flow

- **OAuth** — `signInWithOAuth` → `/auth/callback` exchanges the PKCE code →
  session set → `/dashboard`.
- **Email confirmation** — register redirects to `/verify-email`; the
  confirmation link goes through `/auth/callback`.
- **Password reset** — email link → `/auth/callback?next=/update-password` →
  set a new password → back to login.
- **Route protection** — `proxy.ts` (Next 16 middleware) refreshes the session
  on every request, redirects guests away from `/dashboard`, and redirects
  signed-in users away from auth pages. Server components enforce auth again
  via the DAL in `lib/auth.ts`.

## Project structure

```
app/                 routes, layouts, templates
components/
  ui/                atomic primitives (shadcn-style)
  layout/            navbar, footer, logo
  landing/           hero + code playground, features, testimonials…
  auth/              forms, OAuth buttons, illustrations
  motion/            fade-in, animated check
hooks/               use-scrolled, use-countdown
lib/
  supabase/          browser / server / proxy clients
  validations/       zod schemas
  simulator/         bubble-sort step generator (powers the hero demo)
  actions/           server actions
  content.ts         site copy and data
types/               shared types
proxy.ts             session refresh + route protection
```

## Scripts

```bash
npm run dev      # development server
npm run build    # production build (includes type check)
npm run lint     # ESLint
```
