# Alotive — AI Operational Infrastructure

The Alotive marketing site. Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Geist fonts.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy

Optimized for Vercel — push to a GitHub repo, import in Vercel, deploy. No config changes needed.

## Project structure

```
app/
  layout.tsx        # root layout, Geist fonts, metadata
  page.tsx          # composes all sections
  globals.css       # tailwind + base styles + grain texture

components/
  nav.tsx           # sticky nav with backdrop blur
  hero.tsx          # hero with staggered intro
  problem.tsx       # Hidden Cost of Inefficiency, 3 cards
  pillars.tsx       # 5 Operational Pillars (3+2 grid)
  capabilities.tsx  # sidebar tabs + card grid (33 capabilities)
  process.tsx       # How We Work, 4-step delivery
  proof.tsx         # Performance stats grid
  testimonials.tsx  # Logo strip + 3 quotes
  why-us.tsx        # 4 differentiators
  contact.tsx       # Real form with state + success state
  footer.tsx        # Footer
  ui/section-heading.tsx  # Reusable section header

lib/
  data.ts           # All pillars, capabilities, testimonials, etc.
  cn.ts             # className utility (clsx + tailwind-merge)
```

## Content

All text content lives in `lib/data.ts`. Edit there to update pillars, capabilities, testimonials, process steps, stats, and differentiators.

## Form submissions

The contact form currently logs to console and shows a success state. Before launch, wire `onSubmit` in `components/contact.tsx` to your email service of choice (Resend, Formspree, ConvertKit, etc.) — or to a Next.js API route at `app/api/contact/route.ts`.

## Design system

- Background: near-black (`#0a0a0b`) with a subtle SVG noise grain and a soft radial glow at the hero
- Accent: electric blue (`#3b82f6` / bright `#60a5fa`), used sparingly on CTAs, metrics, and active states
- Typography: Geist Sans (body + display), Geist Mono (labels + stats)
- Motion: Framer Motion with `whileInView` reveals, staggered children on the hero
- Custom tokens live in `tailwind.config.ts`

## Customizing

- Colors: `tailwind.config.ts` → `theme.extend.colors`
- Fonts: swap `geist/font/*` imports in `app/layout.tsx`
- Sections: each component is self-contained — reorder in `app/page.tsx`

## Contact form

The discovery-brief form posts to [Formspree](https://formspree.io) (no backend or API keys in the repo).

1. Create a free form at https://formspree.io
2. Copy the form ID (the part after `/f/` in the endpoint)
3. Add it to `.env.local`:
   ```
   NEXT_PUBLIC_FORMSPREE_ID=your_form_id
   ```
4. Restart the dev server.

If `NEXT_PUBLIC_FORMSPREE_ID` is unset, submissions are logged to the browser console instead of emailed — useful for local development.

## Before launch

- Set `NEXT_PUBLIC_FORMSPREE_ID` (above).
- Update `metadataBase` in `app/layout.tsx` to your real production domain (currently `https://alotive.id`) so Open Graph / social-share previews resolve correctly.
- Replace the placeholder footer links (LinkedIn / X / Privacy / Terms) with real URLs.
