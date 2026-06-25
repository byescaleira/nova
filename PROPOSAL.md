# Nova — Reusable OpenAPI Docs Template

## Problem

Every API project by byescaleira needs a public documentation page. Building one from scratch each time is slow, and copy-pasting from Gate creates drift. We need a single, brutalist, GitBook-style docs template that can be dropped into any project and pointed at any OpenAPI/Swagger spec.

## Solution

Extract the `/docs` page built for Gate into a standalone Next.js 16 template called **Nova**. It renders a friendly, interactive documentation site from a live OpenAPI 2.0/3.0 spec with:

- Scroll-spy sidebar navigation
- Search/filter endpoints
- Expandable endpoint cards with Request / Success / Errors tabs
- Data models as tables
- Error code reference
- Copyable curl examples
- Framer Motion animations with reduced-motion support
- Brutalist dark theme

## Scope

This proposal covers the template repository only. Integration guides for other projects are out of scope for the first 6-week cycle.

## Success criteria

1. `npm run build` passes with no errors.
2. Template can be configured with only a spec URL and project metadata.
3. No Gate-specific copy or routes remain in the template.
4. README explains how to copy the template into a new project.

## Risks

- OpenAPI 3.0 support may require extra parsing beyond the current Swagger 2.0 implementation. We will start with 2.0 only and document the gap.
- Font download failures during static builds. We will keep the same font strategy as Gate and document the cache-clear fix.

## Timeline

One cycle: skeleton, extraction, generalization, README, build verification.

## Decision

Proceed. Template projects still require the full skeleton, but no backend.
