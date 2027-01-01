# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

`README.md` is the unmodified create-next-app boilerplate; ignore it.

## What this is

Personal portfolio for Ali Mohammed Al-Ghanay: a bilingual (`en`/`ar`, default `ar`) Next.js 16 App Router site. One animated home page composed of sections, an `/projects` listing, and a `/notes` area that serves lecture-note HTML generated outside the repo by a sibling tool.

## Commands

```bash
pnpm install
pnpm dev           # http://localhost:3000 → redirects to /ar
pnpm lint          # eslint . — keep it clean
pnpm build         # also type-checks (tsconfig has noEmit) and prerenders notes
pnpm start         # production server, after build
pnpm notes:build   # regenerate content/ + notes/ + public/notes-assets/
```

To open `pnpm dev` from another device, put its hostname or IP (the one in the address bar) in `DEV_ORIGINS` in `.env.local`. Without it Next.js blocks its dev scripts, nothing hydrates, and the `framer-motion` sections stay blank until the no-JS fallback shows them after 3s, without animations.

There is no test runner, no test files, and no testing dependency. `pnpm lint && pnpm build` are the only quality gates — run both before declaring work done.

`pnpm notes:build` shells out to `node ../octospace/packages/cli/dist/bin.js`, so it needs the sibling [Octospace](../octospace) checkout built (`pnpm build` there) and the Notion export at `docs/notion_notes/` (committed). Without Octospace it fails; the site itself, notes included, builds fine from the committed output.

## Architecture

### Locale routing

Every page lives under `src/app/[locale]/`. Three pieces must stay in sync:

- `src/lib/utils/i18n/routing.ts` — `defineRouting({ locales: ["en","ar"], defaultLocale: "ar" })`. Single source of truth; `generateStaticParams` in `projects/page.tsx` and `notes/.../page.tsx` both read `routing.locales` from here.
- `src/lib/utils/i18n/request.ts` — wired in via `createNextIntlPlugin` in `next.config.ts`; picks the catalog from the static `messages` map in `messages.ts` (same folder). Adding a locale means updating that map as well as `routing.ts`, plus an overlay in `src/lib/content.ts`. Two places also assume exactly `en`/`ar`: the `dir` check in `[locale]/layout.tsx` and the navbar's language switch, which links to the first other locale.
- `src/proxy.ts` — locale detection and prefixing. This is Next.js 16's name for `middleware.ts` and is picked up by convention, so nothing imports it; don't delete it or add a `src/middleware.ts`.

Use the wrappers from `src/lib/utils/i18n/navigation.ts` (`Link`, `redirect`, `usePathname`, `useRouter`) rather than `next/link` / `next/navigation`, so hrefs get the locale prefix. Note the consequence in `src/components/ui/navbar.tsx`: `usePathname()` returns the path *without* the locale, so anchor links are emitted bare (`#about`) on the home page and root-relative (`/#about`) elsewhere. Any new nav entry must respect that `hrefFor` logic, and its label comes from the `Nav` message namespace, not from `name` in `navs.json`: add the key to both catalogs and to the `NavKey` union in `navbar.tsx` (the lookup is cast, so the compiler won't catch a missing key). On the home page the active nav item comes from an IntersectionObserver scroll-spy keyed on section ids (route entries like `/projects` map to the same-named section), and the inline nav shows from `lg` up — below that, the menu is a Radix Dialog bottom sheet.

The site is fully bilingual. Two translation layers:

- **UI copy** lives in `src/lib/constants/messages/{en,ar}.json`, read with `useTranslations("Namespace")` (client and sync server components) or `getTranslations` (async server code, `generateMetadata`). Keys are type-checked against `en.json` via `src/global.d.ts`, and `src/lib/utils/i18n/messages.ts` uses `ar satisfies typeof en`, so a key missing from `ar.json` fails `pnpm build`. Add every new string to both files. Pages call `setRequestLocale(locale)`. The home page has no `generateStaticParams`, so `/[locale]` builds as dynamic (`ƒ`) while `/projects` and `/notes` are prerendered.
- **Data content** (projects, experience, certifications) comes from `getContent(locale)` in `src/lib/content.ts`. The English JSON in `src/lib/constants/` stays the source of truth for every field; `src/lib/constants/ar/*.json` are overlays of translated text fields keyed by item `id` (untranslated fields fall back to English). Add a new item to the English file, then its Arabic text to the overlay; don't duplicate URLs or flags there. Brand/company names that only exist in Latin script are left untranslated.

Typography for Arabic: `globals.css` swaps the font stacks under `body:lang(ar)` to IBM Plex Sans Arabic (do not add it to the English stack — next/font ships its Latin faces too, which would replace Space Grotesk/Archivo), and zeroes `letter-spacing` for Arabic because `tracking-*` breaks letter joining. The navbar has a no-JS language switch (`<Link href={pathname} locale={other}>`).

### Home page composition

`src/app/[locale]/page.tsx` is a flat list of section components. Each section is its own folder under `src/components/` exporting `ui.tsx` as default, and each owns its scroll anchor and chrome:

```
<section id="projects" className="py-24 sm:py-32 px-6 bg-background">
  <div className="max-w-6xl mx-auto"> ... </div>
```

Anchor ids (`home`, `projects`, `experience`, `about`, `certifications`, `notes`, `contact`) are what `src/lib/constants/navs.json` links to — renaming one breaks the navbar silently. Section backgrounds are either `bg-background` or `bg-muted/30`. Nearly every section is `"use client"` because of `framer-motion`; the standard reveal is `initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-100px"}}`.

`src/components/projects/ui.tsx` is just a re-export of `featured-list.tsx`, which shows only the featured projects that have `screens`, as case studies (`case-study.tsx`): the home page is about Ali first, so the hero is his portrait and About comes before the work. The full `/projects` page uses `main-projects.tsx`, which adds the other featured projects as a compact list, and also shows the non-featured ("learning") projects as cards (`project-grid.tsx`). To add a project, edit `src/lib/constants/projects.json` and its `ar/projects.json` overlay; no component changes are needed. A case study needs `screens`, `screenAlts`, `screenKind` (`phone` or `desktop`), `color` and `highlights` (images in `public/projects/`), and may have `appStoreUrl`, `playStoreUrl` or `detailsPath`. Use `"liveUrl": "#"` when there is no working site; no button is shown. The card monogram (`initials`) is derived from the English title in `content.ts`.

The home page's theme is a journey from Tripoli to Malta. `herosection/journey-map.tsx` is a hand-projected SVG map (the scale is in its header comment; `LAND` and the city points share it) with the portrait as the Malta pin. `experience/ui.tsx` draws the jobs as stops on a route that fills with scroll. `notes/book.tsx` renders the top-level notes volumes as books, on the home page and on `/notes`: a volume needs an entry in `COVERS` and in the `Notes.books` messages, otherwise `/notes` shows it as a plain card.

### Data files

`src/lib/constants/*.json` drive the content: `projects.json` (array, `featured` flag), `experience.json` (array with `category`), `certifications.json` (object with `certificates` / `academic` / `leadership` arrays), `navs.json`. Components read these through `getContent()` and take their types from the `Content` / `Project` exports in `src/lib/content.ts`, which are inferred from the JSON, so a shape change in JSON propagates as type errors at build time — that is the intended feedback loop. The certifications section previews `data.<category>.at(-1)`, i.e. **the last array element is the one shown on the home page**; append new entries accordingly.

### Notes pipeline

`content/`, `notes/`, and `public/notes-assets/` are generated — never hand-edit them. The built pages (`notes/`), their images (`public/notes-assets/`) and `content/migration-manifest.json` are committed, along with the Notion export in `docs/notion_notes/`, so both the MSSD and bachelor's notes work on a fresh clone. The rest of `content/` and `notes/assets/` are intermediate and gitignored.

The repo is public. Other students' email addresses in the MSSD "Lect#4 Networking" note were replaced with `studentN@example.com`; a fresh Notion export brings them back, so replace them again before committing one.

`src/app/[locale]/notes/[[...slug]]/page.tsx` reads the filesystem at build time: it walks `notes/**.html` for `generateStaticParams`, and injects the matching fragment with `dangerouslySetInnerHTML` after rewriting site-absolute `href="/..."` to `/{locale}/notes/...`. Fragment styling is the `.notes-content` block in `globals.css` plus the KaTeX stylesheet imported in that page. `/notes` itself has no fragment: it is a React index of the top-level volumes (`src/components/notes/volume-list.tsx`). The sidebar/breadcrumbs come from a different artifact: `src/lib/utils/notes-tree.ts` merges `content/migration-manifest.json` (Notion) and `notes/bachelor-manifest.json` (committed) into a tree. Both the manifest and the fragments degrade gracefully when missing (`loadManifest()` returns `null`, `/notes` shows an empty-state), which is why the site still builds without running the pipeline.

The bachelor's section (`/notes/bachelor`) does not come from Notion. `scripts/bachelor/build.mjs`, run by `pnpm notes:build` after the migration, generates it from `scripts/bachelor/courses.mjs` (courses) and `volumes.mjs` (titles and introductions, in the voice of the MSSD notes) and writes `notes/bachelor-manifest.json`. It writes each page as `page.md` plus `page.ar.md`; `/ar` serves the `.ar.html` fragment when one exists, and manifest entries may carry per-locale `titles` and an `order`. Courses are listed in transcript order, grouped by semester studied (not by the university's plan). The graduation project (`ITSE500`) is flagged `body: true`, so its page comes from `scripts/bachelor/pages/ITSE500.md` and `.ar.md`. Images and the PDF in `scripts/bachelor/pages/ITSE500/` are published with it; write `{{files}}/x.png` for an image and `/notes-assets/{{files}}/x.pdf` for a download. The PDF is a redacted copy of the graduation report (student numbers, and personal data in screenshots); don't replace it with the original. To add notes to any other course, create `scripts/bachelor/notes/<CODE>.md` (optionally `<CODE>.ar.md`) and rebuild. `scripts/collect_uot_program.py` is the one-off Safari collector used to research the course list; its output is gitignored.

Deployment: Vercel serves the committed notes. After changing anything in `scripts/bachelor/` or `docs/notion_notes/`, run `pnpm notes:build` and commit the regenerated `notes/`, `public/notes-assets/` and `content/migration-manifest.json` too.

### Theming

`next-themes` with `attribute="class"`, so dark styles rely on `@custom-variant dark (&:is(.dark *))` in `globals.css`. Tokens are declared as CSS variables in `:root` / `.dark` and mapped in `@theme inline`. Fonts are exposed as `font-sans` (Space Grotesk) and `font-heading` (Archivo) — headings use `font-heading` explicitly as well as through the `@layer base` rule.

**Keep the `hsl()` wrappers.** Color tokens are stored in `:root` / `.dark` as bare HSL triplets (`--background: 0 0% 98%`) so they can be re-themed, and `@theme inline` wraps each one — `--color-background: hsl(var(--background))`. The wrapper is load-bearing: `@theme inline` substitutes the *value*, so mapping a token through unwrapped emits `background-color: 0 0% 98%`, which browsers drop, silently killing every semantic utility (`bg-background`, `text-foreground`, `border-border`, `text-accent`, …). Opacity modifiers like `bg-muted/30` still work — they compile to `color-mix(in oklab, hsl(var(--muted)) 30%, transparent)`. `route`, `sea`, `land` and `coast` are the map colours. When adding a token, add the triplet to both `:root` and `.dark` and the `hsl()`-wrapped mapping to `@theme inline`.

Shared presentational pieces live alongside the shadcn primitives: `src/components/ui/section-heading.tsx` (eyebrow + title + description used by every section and `/projects`) and `src/components/ui/social-links.tsx` (hero, contact, footer). `src/components/motion-provider.tsx` wraps the app in `MotionConfig reducedMotion="user"`; the CSS reduced-motion rule in `globals.css` does not reach framer-motion's JS-driven transforms. It also sets `data-hydrated` on `<html>`; until then, `reveal-without-js` in `globals.css` shows anything server-rendered with `opacity:0` after 3s (at once when scripting is off), so content never depends on JavaScript. `.notes-content` blocks use `unicode-bidi: plaintext` so English notes keep their punctuation under the RTL layout; elsewhere, use logical utilities (`ms-`/`me-`/`ps-`/`start-`/`text-start`, `rtl:rotate-180` on directional arrows) rather than physical ones.

## Conventions

- Function components in `.tsx`; default exports for sections and pages. `"use client"` only where hooks, browser APIs, or `framer-motion` are used. Import motion from `framer-motion`; the `motion` package is not a dependency.
- Combine classes with `cn()` from `@/lib/utils/cn`; import via the `@/*` alias, not relative paths.
- Keep shadcn/ui primitives in `src/components/ui/` and add new ones with `npx shadcn add <component>` (New York style, neutral base, `components.json` aliases `utils` → `@/lib/utils/cn`).
- `3d-pin`, `lamp`, `sparkles`, `text-generate-effect` and `avatar` in `src/components/ui/` are currently imported nowhere (the `@tsparticles/*` dependencies exist only for `sparkles`), so don't take them as examples of the current design.
- ESLint ignores `docs/`, `notes/`, `content/`, `public/`, `.next/`.
- The contact form posts to a public Formspree endpoint (`https://formspree.io/f/moveaqqk`) with `react-hook-form` + `zod`. Don't change the endpoint.
