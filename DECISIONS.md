# Decisions

| Date | Decision | Context | Consequences | Status |
|---|---|---|---|---|
| 2026-06-24 | Create standalone template called Nova | Gate's `/docs` page was too good to keep project-specific. A reusable template avoids rebuilding docs for every API. | New repo, generic config, easier onboarding for future projects. | Active |
| 2026-06-24 | Keep Swagger 2.0 first | Gate currently exposes Swagger 2.0. Supporting OpenAPI 3.x adds complexity not needed for the MVP. | Faster ship. Users with OpenAPI 3.x specs will need to convert or wait. | Active |
| 2026-06-24 | Use config.ts for all project-specific data | Keeps template code clean and copy-paste friendly. | Changing project name, spec URL, or nav only touches one file. | Active |
| 2026-06-24 | Preserve brutalist design system from Gate | Visual identity is part of byescaleira brand. | All docs sites look related but can still be customized via CSS variables. | Active |
| 2026-06-24 | Static export only | Docs sites are read-only and cheap to host anywhere. | No server runtime, no API secrets in the frontend. | Active |
| 2026-06-24 | AI-generated code, human-reviewed | The original docs page was built with AI assistance. Extracting it into a template continues that workflow. | Need clear documentation of AI use and human review before production use. | Active |
