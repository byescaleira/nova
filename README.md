# Nova

A reusable, brutalist, GitBook-style documentation template for any API project.

Nova renders a friendly, interactive documentation site from a live OpenAPI 2.0 (Swagger) spec. Drop it into a project, point it at your spec, and ship.

## What you get

- **Single-page docs** with scroll-spy sidebar navigation
- **Search/filter** endpoints by path, summary, or description
- **Expandable endpoint cards** with Request / Success / Errors tabs
- **Data models** rendered as tables
- **Error reference** section
- **Copyable curl examples** generated from the spec
- **Reduced-motion support** via `useReducedMotion`
- **Brutalist dark theme** with space-codename palette
- **Static export** ready for any static host

## Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Framer Motion
- Lucide icons

## Quick start

1. Copy this template into your project (or clone and rename).
2. Edit `src/lib/config.ts`:
   - `projectName`
   - `projectDescription`
   - `specUrl`
   - `baseUrl`
   - `navItems`
   - `guides`
   - `errorCodes`
3. Replace the favicon and logo in `src/app/layout.tsx` and `src/components/header.tsx`.
4. Run:

```bash
npm install
npm run build
```

5. Deploy the `dist/` folder.

## Configuration

All project-specific values live in `src/lib/config.ts`. The rest of the code is generic.

## Customization

- Colors are CSS variables in `src/app/globals.css`.
- Typography uses DM Sans, Space Grotesk, and JetBrains Mono via `next/font/google`.
- Components in `src/components/` are styled with Tailwind utilities and the brutalist design tokens.

## Project status

Nova is in **Dust** (v0.x). It currently supports Swagger 2.0 specs. OpenAPI 3.x support is on the roadmap.

---

Built by [Rafael Escaleira](https://byescaleira.com) · [@byescaleira](https://x.com/byescaleira)

If something here helped you, let me know. If something is wrong, tell me louder.
