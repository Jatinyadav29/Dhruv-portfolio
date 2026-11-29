# Dhruv Mehra · Portfolio

Single-page portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4, motion (Framer Motion), lucide-react, simple-icons and Lenis.
The layout follows `../design-reference/DESIGN_SPEC.md`: a dark single-column profile, italic serif headings, and a floating bottom dock.

## Editing content

**All content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).** Components only read from it.
Search that file for `TODO` to see what still needs real content (quote, resume).

## Media

Placeholders are shown until these files exist in `public/`:

| What | Path |
| --- | --- |
| Profile photo | `public/profile.jpg` |
| Banner (still) | `public/banner.jpg` |
| Project cover | `public/projects/<slug>/cover.jpg` |
| Project hover video | `public/projects/<slug>/preview.mp4` |

Slugs: `aetheria`, `rivr-defi`, `amphibious-combat-rig`, `aero-hydro-rig`, `lotus-elise`.

Raw screenshots and screen recordings live in `media-src/<slug>/` (gitignored, not deployed).
Covers are the screenshot resized to 1600px JPEG; previews are a 20s, 960×540 MP4 cut from the recording:

```bash
sips -s format jpeg -s formatOptions 82 --resampleWidth 1600 media-src/<slug>/*.png --out public/projects/<slug>/cover.jpg
avconvert -s media-src/<slug>/*.mov -p Preset960x540 -o public/projects/<slug>/preview.mp4 --replace --start 1 --duration 20
```

Resume: put a PDF in `public/` and set `PROFILE.resume`. Until then, the resume button opens an email request, and the footer has no Resume link.

## Structure

- `src/App.tsx`: page order
- `src/components/`: Hero, TechStack, Projects (grid/list toggle, show all), Experience, Certifications, QuoteCard, Footer, Dock, Logo
- `src/index.css`: design tokens for dark (default) and light themes
- `src/lib.ts`: Lenis smooth scroll and the section scroll helper

## Scripts

```bash
npm install
npm run dev      # dev server
npm run build    # production build → dist/
npm run preview  # preview the build
```
