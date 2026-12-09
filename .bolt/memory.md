# Project memory

## Product intent & audience

- Website for **Charles Kulwa Memorial Hospital**, a private healthcare institution in Uyovu Ward, Bukombe District, Geita Region, Tanzania.
- Founded 1997; officially accredited as a hospital in 2020. Positioned as a trusted, growing community healthcare provider.
- Key messaging: quality, affordable, accessible care with a patient-first commitment.
- Audience: local community members/patients seeking healthcare info; content is community-facing and trust-oriented.

## Brand personality & voice

- Trustworthy, caring, professional — emphasizes community roots and growth over time (1997 → 2020 accreditation narrative).

## Visual design & UX direction

- Built with Vite + React, Tailwind CSS, lucide-react icons (per `.bolt/prompt` global instructions; no extra UI/icon packages).
- Has an About page with an "Our History" section.

## Decisions, constraints & rationale

- About-page content is **database-driven**: visible text comes from a stored record when one exists, with hardcoded fallback text in the component. Updates must be applied in both places.
- History text is editable via an admin panel (About page "History" field); admin edits override seeded/fallback text.

## Open questions & assumptions

- Assumption: other About-page sections (and possibly other pages) follow the same DB-with-fallback pattern — worth confirming before editing them.
- Unknown: whether other site content (services, contact info, leadership) should also be seeded or is managed solely via the admin panel.