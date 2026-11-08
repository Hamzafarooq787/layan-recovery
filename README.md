# Layan Recovery

Next.js App Router website for Layan Recovery in Sheffield. It includes the homepage, service overview, eight service detail pages, About and Contact.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production check, run `npm run build` and `npm run typecheck`.

The quotation form opens WhatsApp with the customer's message filled in. The customer sends it from WhatsApp. No server credentials are needed.

The sitemap defaults to https://layan-recovery.vercel.app. Set `NEXT_PUBLIC_SITE_URL` if deploying to a different canonical domain.
