# Cook ledger: Dhruv portfolio

Copy this to `cook/ROUNDS.md` at the start of a run. Keep the header current. Add one round entry per round, newest at the bottom. Label every number as measured or eyeballed.

Started: 2026-11-28 18:10 IST
Time: floor none | cap 2h (ends 20:10 IST)
Bar: composition 95 | type 95 | color 97 | components 95 | motion 9/10 (UI layout recreation, content differences excluded)
Calibration offset: [none yet] (from [user estimate, date])
Usage: not readable
Gate: stills approved no | final = working site + build check
Best so far: round 7, `cook/stills/r07/` (no git)

## Decisions

- 18:12 Cook state lives in dhruv-portfolio/cook; old src backed up to cook/backup/src-2026-11-28.
- 18:15 Dropped react-router + gsap (single page, user dropped detail pages/palette/cursor); added motion + lucide-react; kept Lenis.
- 18:16 Inspo MCP search had no close match for this layout; the local screenshots are the reference.
- 18:20 Short card titles (Aetheria, RIVR DeFi, ...) so 30px serif titles stay on one line; full names in aria-labels.
- 18:20 Placeholder quote (Dijkstra) marked TODO; banner is a code-drawn night ridge placeholder until /public/banner.jpg exists.
- 18:21 Resume button mails a resume request until PROFILE.resume is set; speaker button uses speechSynthesis for the name.
- 18:22 Shots at 1292x903 (R02–R08 are that viewport at 0.6 scale).

## User feedback inbox

- 18:09 interview: rework dhruv-portfolio; close layout recreation; cap 2h; drop all old extras | done (round 1)

---

## Round 01

Time: (ledger times for r01/r02 were estimates; real clock: run started 18:09, r07 done 18:21)
Focus: initial build of every section to DESIGN_SPEC.md
Stills: cook/stills/r01 | Side by side: cook/compare/r01
Scores: self only (logged, never decides): layout already close; gaps: dock contrast, quote card too small, badges small, footer padding, mobile overflow 407px.
Measured: mobile scrollWidth 407 (overflow), console errors 0.

## Round 02

Time: 18:30 to 18:38
Focus: round 1 gaps
Changes: dock button bg/icon lighter, ring lighter; badges 13px; stack icons 18px on card bg; quote card 736px wide; footer pt-24; banner ridges; mobile pill wraps; role line gap fix.
Measured: mobile scrollWidth 375 (fixed); console errors 0; ref footer band rgb(23,23,23) vs ours rgb(17,17,17) → set --band #171717 after render; ref dock button rgb(63,63,63).
Critics (2): A comp 78-90 / comp(onents) 74-82; B comp 84-89, components 80-85. Main shared gap: secondary text/icons 1-2 tones too dim and small; content asks (more socials, visitor pill, red badges) rejected as out of spec.

## Round 03-05

Focus: critic gaps (dimness, sizes, mobile).
Changes: brighter socials/footer icons, larger stack circles and badges, more image→title spacing, R3F glyph fix, Let's talk 68px, chevrons hover-only on desktop, "& Problem Solver" kept together on mobile.
Measured (motion.mjs): rotator widths 304→201→178→304 px every ~2.5s; show all → 5 cards; list view → 5 rows; theme persists to localStorage; dock click lands #experience at 33px; reduced motion: marquee animation none, rotator stays on first role. Build passes, 0 console errors, mobile scrollWidth 375.
Critics r05 (2): C 85-92, D 85-92 per dimension.

## Round 06

Changes: project gutter 40px (measured from ref), borderless banner, tinted placeholders, footer 2-col grid aligned to blurb, quote spacing, brighter rail.
Critics r06 (2): E 88-94 (median ~92), F 80-92 (mostly placeholder/content complaints).

## Round 07

Changes: rhythm (Tech Stack/Projects headings within 2px of ref), solid #333 rail, 36px stack circles, larger badges, dimmer descriptions, firmer cert borders, footer tiles 40px + more vertical space.
Measured: Tech Stack heading y≈702 vs ref 700; Projects y≈850 vs ref 852 (from side-by-side at 0.6). Build passes, 0 errors, mobile 375.
Not checked: critics on r07 (self-checked only).
Stop check: bar 95 not met by critic median (~91-92), remaining gaps mostly placeholder media/content | cap not reached | stills approved: waiting for user | site builds.
Next focus if continued: real media (banner, avatar, covers) will lift S01/S02 most; then avatar ring and footer link pitch.

