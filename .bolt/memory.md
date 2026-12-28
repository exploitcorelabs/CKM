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

- Brand colors: green (primary CTA), red (announcement strip, emergency), white/dark neutrals; softer reds, dark-green gradient footer, subtle gradients.
- **Header (implemented)**: red-gradient announcement strip; underline-style active nav highlight; shadow + blur on scroll; animated hamburger with staggered slide-down mobile menu; pill-style language switch left of logo; "Book Appointment" header CTA (also at bottom of mobile menu).
- **Buttons (implemented)**: one shared system — primary (green), emergency (red), outline (white border) — consistent rounded shape, hover lift, press effect, visible focus rings, 44px mobile tap targets. Used on hero CTAs; available site-wide.
- **Footer (implemented)**: dark green gradient, logo + tagline + circular social icons, Quick Links/Contact Info columns with hover arrows, "Open 24/7" card with booking button, tappable phone/email links with real contact details as fallbacks, bottom bar with copyright and "Back to top".
- **Interactions**: subtle, performance-friendly (hero golden sparkles); respect `prefers-reduced-motion` throughout.
- **i18n**: missing translation keys surfaced during implementation (header/footer CTA) — new bilingual entries added; verify `t` fallback behavior when adding keys.
- Stack per `.bolt/prompt` global instructions (Vite + React, Tailwind, lucide-react only; no extra UI/icon packages).

## Decisions, constraints & rationale

- About-page content is **database-driven**: visible text comes from a stored record when present, with hardcoded fallback in the component; edits must be applied in both places. Admin panel edits override seeded/fallback text.
- New Year 2027 effects are **time-boxed via a hardcoded date check** (Dec 20 – Jan 7, auto-removal, no manual cleanup). Deliberate code-based control, not an admin setting; admin-toggleable flag would be a small follow-up if requested.
- Homepage thank-you band ("28 years of trust") is seasonal and disappears automatically.
- 2027 UI refresh plan (header, buttons, footer, New Year touches, accessibility/consistency pass) — **implemented and build verified**.

## Open questions & assumptions

- Assumption: other About-page sections (and possibly other pages) follow the DB-with-fallback pattern — confirm before editing.
- Unknown: whether other site content (services, contact info, leadership) is seeded or managed solely via the admin panel.
- Unresolved: whether seasonal effects should become admin/settings-toggleable rather than the current hardcoded date check.