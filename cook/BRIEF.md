# Brief: Dhruv Mehra portfolio (mohanx-style layout)

Target: rebuild dhruv-portfolio as a close recreation of the reference layout and design language (design-reference/DESIGN_SPEC.md), with only Dhruv's content. Stack: Vite + React 19 + TS + Tailwind v4 + motion + lucide-react + simple-icons (+ Lenis).
References: cook/refs/R01 to R08 (= design-reference/screenshots/01-hero-techstack … 08-footer). Recreate the layout closely; never copy the reference's text, images, banner art, avatar, logo, quote or names.
Bar (UI stills, layout/style similarity, content differences excluded): composition 95, type 95, color 97, components/detail 95, motion 9/10 (eyeballed vs spec §6).
Calibration offset: none yet.
Rules: follow DESIGN_SPEC.md (tokens, type, sections, skips). Media are placeholders. Skip GitHub activity, sponsors, insights, testimonials, blog, tools, visitor counter, Spotify (replace with "Currently building: AETHERIA"). Socials: LinkedIn, Email, Website only (no GitHub). Respect reduced motion; aria-labels on icon buttons.
Dropped from old site (user choice): project detail pages, command palette, season cursor. Old src backed up at cook/backup/src-2026-11-28.
Time: hard cap 2h. Started: 2026-11-28 18:10 IST. Cap: 20:10 IST.
Hardware: local Mac; screenshots via Playwright chromium at 1292x903.
Deliverable: the working site in dhruv-portfolio (npm run build passes) + stills at desktop and 375px mobile.
Permissions: download npm deps yes, push no, publish no.
User's words: "use the design-reference folder for all the reference … take a small interview". Interview: rework dhruv-portfolio; close layout recreation; hard cap ~2h; drop all old extras.
