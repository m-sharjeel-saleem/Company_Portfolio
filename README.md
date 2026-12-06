# Sharjeel Saleem · portfolio site

The business portfolio for Sharjeel Saleem, AI automation and agentic AI engineer.
Built with Next.js (App Router), TypeScript and Tailwind, with Motion for animation and Lenis for smooth scrolling.

## What's in it

- **Home** (`app/page.tsx`): hero, client logos, impact numbers, "hire me as" roles, services explorer, Claude certification, the pinned work wall, about, ways to work together, process, fit, FAQ and the contact brief.
- **Case studies** (`app/work/[slug]/page.tsx`): one statically generated page per project, with its own URL you can send to a client, e.g. `/work/zap-it-pest-control`.
- **Contact** (`app/actions.ts`): a server action that emails the brief through Resend. If email isn't configured, the form copies the message so the visitor can paste it on LinkedIn.
- **SEO**: page metadata, a generated Open Graph image, `sitemap.xml`, `robots.txt` and JSON-LD.

All the words, numbers and projects live in **`lib/content.ts`**. Edit that file to change copy; you rarely need to touch the components.

## Setup

Requires Node 20 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                   # http://localhost:3000
```

### Environment variables

| Name | Required | What it does |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes, in production | Your live URL, used in metadata, the sitemap and social previews |
| `RESEND_API_KEY` | No | Turns on emailing of contact briefs |
| `CONTACT_TO_EMAIL` | With Resend | Where briefs are sent |
| `CONTACT_FROM_EMAIL` | With Resend | Sender, on a domain verified in Resend |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Shows your email beside the contact form |
| `NEXT_PUBLIC_BOOKING_URL` | No | Adds a "Book a call" button (Calendly, Cal.com, etc.) |
| `NEXT_PUBLIC_GTM_ID` | No | Loads Google Tag Manager, only after the visitor accepts the cookie notice. The form pushes `brief_sent` and `brief_copied` events |

Never commit `.env.local`. It is already in `.gitignore`.

## Scripts

```bash
npm run dev        # local development
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # TypeScript check
```

## Security and performance

- Security headers (no framing, nosniff, strict referrer, HSTS, locked-down permissions) are set in `next.config.ts`.
- The contact form validates input with zod, has a honeypot field, and limits each IP to 5 briefs per 10 minutes.
- Images are served as AVIF or WebP at the right size, and screenshots are cached for a year.
- All animation respects the visitor’s reduced-motion setting.

## Legal notes

- `/privacy` covers the contact form, hosting logs and analytics. Update the retention period and contact details if they change.
- Analytics only load after consent, which EU and UK visitors require.
- Get written permission from each client before showing their logo and screenshots.
- The first-milestone promise is a voluntary guarantee. Honour it exactly as written on the site, and put the same wording in each project plan.

## Deploying

Deploy to the company Vercel team account: import the repository, add the environment variables above, and set the production domain. Keep the repository in a company GitHub organisation.

## Editing guide

- **Add a project**: add an entry to `projects` in `lib/content.ts` and put its screenshots in `public/work/`. Its case study page is created automatically.
- **Change the photo**: replace `public/sharjeel.jpg` (portrait, about 4:5).
- **Client logos**: one-colour PNGs in `public/logos/`. Roar Global and Sideline are typed wordmarks in `components/Sections.tsx`; swap in real logo files when you have them.
- **Colours and type**: tokens at the top of `app/globals.css` and in `tailwind.config.ts`.
