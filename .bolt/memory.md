# Project memory

## Product intent & audience

- Website for **Charles Kulwa Memorial Hospital**, a private healthcare institution in Uyovu Ward, Bukombe District, Geita Region, Tanzania.
- Founded 1997; accredited as a hospital in 2020. Messaging: quality, affordable, accessible, patient-first care.
- Audience: local community members/patients; content is community-facing and trust-oriented.
- Site includes a homepage (hero, articles), About page ("Our History" section), appointment booking, emergency contact, and bilingual language switch (SW/EN).

## Brand personality & voice

- Trustworthy, caring, professional — community roots and growth narrative (1997 → 2020 → 28 years of trust into 2027).
- Seasonal tone can be warm/celebratory but must stay tasteful, not overwhelming.

## Visual design & UX direction

- Brand colors: green (primary/emergency-adjacent CTA), red (announcement strip, emergency), white/dark neutrals. Moving toward softer reds, dark-green gradient footer, subtle gradients.
- **Header**: refined announcement strip; nav with spaced items and underline-style active highlight (replacing plain background boxes); animated hamburger with slide-down staggered mobile menu; shadow + blur transparency on scroll; pill-style language switch; "Book Appointment" header CTA.
- **Buttons**: one shared system — primary (green), emergency (red), outline (white border) — consistent height, rounded, hover lift, press effect, visible focus outlines, larger mobile tap targets.
- **Footer**: dark green gradient, logo + tagline + circular social icons, two link columns (Quick Links, Contact Info) with hover arrows, bottom bar with copyright and "Back to top" button.
- **Interactions/animations**: prefer subtle, performance-friendly effects (e.g., slow-drifting hero sparkles); always respect `prefers-reduced-motion`.
- **Standards**: consistent spacing/heading scales across pages, WCAG-readable contrast, mobile-first responsive checks, build verification after UI passes.
- Stack per `.bolt/prompt` global instructions (Vite + React, Tailwind, lucide-react only; no extra UI/icon packages).

## Decisions, constraints & rationale

- About-page content is **database-driven**: visible text comes from a stored record when present, with hardcoded fallback in the component; edits must be applied in both places. Admin panel edits override seeded/fallback text.
- New Year 2027 effects are **time-boxed**: ribbon/badge shown late Dec–early Jan with auto-removal; homepage thank-you band ("28 years of trust") designed to be easily toggled off after the season.
- 2027 UI refresh plan agreed: header, buttons, footer, New Year touches, and an accessibility/consistency polish pass.

## Open questions & assumptions

- Assumption: other About-page sections (and possibly other pages) follow the DB-with-fallback pattern — confirm before editing.
- Unknown: whether other site content (services, contact info, leadership) is seeded or managed solely via the admin panel.
- Unconfirmed: exact holiday-window dates and how the seasonal effects should be toggled (hardcoded date check vs. admin/settings flag).