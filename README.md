# Faisal BH — Ecommerce Growth Roadmap

Opt-in landing page for [faisalbh.com](https://faisalbh.com) built with Next.js App Router.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- SEO: metadata, Open Graph, Twitter Card, canonical, sitemap, robots, JSON-LD

## Develop

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Opt-in API

`POST /api/opt-in` with `{ "email": "you@example.com" }`.

Wire your ESP (ConvertKit, Beehiiv, Resend, etc.) inside `src/app/api/opt-in/route.ts`.
