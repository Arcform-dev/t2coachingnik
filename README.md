# T2 Coaching — Redesign

Complete visual redesign of the T2 Coaching website. Same content, same color palette, entirely new layout and component architecture. Built for Cloudflare Pages.

## Stack

- **Framework**: Next.js 14 (static export)
- **Styling**: Tailwind CSS 3 + custom design tokens
- **Fonts**: Barlow Condensed (display), Barlow (headings), Inter (body)
- **Deploy**: Cloudflare Pages

## Development

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build & Deploy

```bash
npm run build      # outputs to out/
```

Deploy the `out/` directory to Cloudflare Pages.

### Cloudflare Pages Settings

| Setting | Value |
|---|---|
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node.js version | 20 |

## Color Palette

| Token | Hex | Usage |
|---|---|---|
| Brand Primary | `#3B9ECC` | CTAs, accents, links |
| Brand Dark | `#1A6B99` | Hover states |
| Brand Light | `#D6EEF8` | Light fills |
| Brand Mist | `#EBF5FB` | Backgrounds |
| Midnight | `#0F1C2E` | Dark sections, primary text |
| Slate Text | `#4A5568` | Body copy |
| Chalk | `#F7F9FB` | Off-white sections |
| Accent | `#E8A020` | Stars, secondary highlights |
| Endurance | `#2D9E6B` | Success, Kona badges |
