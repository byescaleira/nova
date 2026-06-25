# Architecture

Nova is a static Next.js 16 application that turns a live OpenAPI spec into a single-page documentation site.

## Directory structure

```
nova/
├── src/
│   ├── app/
│   │   ├── globals.css      # Design tokens and brutalist utilities
│   │   ├── layout.tsx       # Root layout, fonts, metadata
│   │   └── page.tsx         # The docs page
│   ├── components/
│   │   ├── header.tsx       # Top navigation
│   │   ├── footer.tsx       # Bottom signature
│   │   ├── brutalist-card.tsx
│   │   ├── docs/
│   │   │   ├── code-block.tsx
│   │   │   ├── endpoint-card.tsx
│   │   │   ├── model-table.tsx
│   │   │   ├── sidebar.tsx
│   │   │   └── mobile-nav.tsx
│   │   └── method-badge.tsx
│   └── lib/
│       ├── api.ts           # Generic fetch helpers
│       ├── config.ts        # Project-specific values
│       ├── errors.ts        # Error envelope handling
│       ├── openapi.ts       # OpenAPI parsing helpers
│       └── utils.ts         # cn() helper
├── public/
├── package.json
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## Data flow

1. At build time, Next.js prerenders `/`.
2. The page fetches the configured OpenAPI spec from `src/lib/config.ts`.
3. `src/lib/openapi.ts` parses paths, operations, definitions, and refs.
4. Components render sections: hero, guides, data models, endpoint groups, errors.
5. All interactivity happens client-side after hydration.

## Configuration

`src/lib/config.ts` is the only file that should change between projects.

## Design system

Colors, typography, and spacing live in `src/app/globals.css` as CSS variables and Tailwind utilities. The palette is based on the byescaleira space theme.

## Static export

`next.config.ts` sets `output: "export"` and `distDir: "dist"`. The result is a folder of static assets that can be deployed to any host.
