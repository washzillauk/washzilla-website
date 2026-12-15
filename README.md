# Washzilla website

Next.js (App Router) + Tailwind CSS v4 rebuild of [washzilla.co.uk](https://washzilla.co.uk), with the same pages, copy, images, videos and look.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/services` | Services overview |
| `/services/pressure-washing` … `/services/commercial-exterior-cleaning` | Six service pages |
| `/case-studies` | Case studies (videos) |
| `/gallery` | Photo gallery with lightbox |
| `/contact` | Contact and quote form |

Shared pieces live in `components/` (header with mobile menu, footer, mobile call bar, quote form) and contact details in `lib/site.ts`. Images and videos are in `public/media/`.

## Quote form email

The form posts to `app/api/quote/route.ts`, which emails the request (with up to 5 photos) through [Resend](https://resend.com). Set these environment variables in Vercel:

- `RESEND_API_KEY` – Resend API key
- `QUOTE_TO_EMAIL` – inbox that should receive quote requests
- `QUOTE_FROM_EMAIL` – optional sender on a domain verified in Resend

Until they are set, submitting the form opens the visitor's email app with the details filled in, addressed to the business email.

## Develop

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
