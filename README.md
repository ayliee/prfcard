# Ayle Bento Portfolio

A pixel-faithful dark bento portfolio built with Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS 4.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Use `npm run build` and `npm run start` for the production build, `npm run typecheck` to verify types, or `npm run check` to run both checks in sequence.

## Responsive scaling

The page uses the requested container rule: `.bento` has `width: min(600px, 100% - 2rem)` and `margin-inline: auto`. A CSS container query scales the fixed 405 by 504 pixel reference artwork to the container width, while a viewport-height cap prevents short screens from overflowing.

`app/responsive.css` retains explicit mobile, tablet, laptop, desktop, and short-landscape media queries for the height gutter. All four grid rows share the same left and right edges, including the five-tile social row.

## Live data

Lanyard supplies the Discord avatar and animated avatar decoration for user `544047377540186114`. The decoration is overlaid over the circular Discord profile image, with local image fallbacks if a CDN request fails.

The GitHub REST API supplies the three most recently updated repositories from `github.com/ayliee`. Each preview card links to its repository. Set `GITHUB_TOKEN` in the environment to use an authenticated GitHub request when desired.

## Favicon and link embeds

The crescent moon artwork is used as the site favicon and as the social embed image. Transparent `public/icon.png`, `public/favicon.ico`, and `public/apple-touch-icon.png` serve browser tabs and home-screen icons, while `public/media/moon-embed.png` places the same moon on the dark embed square.

Discord and other social previews use `Ayle / Meow` as the embed title and the exact two-line description from `lib/config/embed.ts`. A cream `theme-color` produces the light left accent bar, while the square thumbnail and `twitter:card=summary` keep the image small and right-aligned in Discord.

Discord caches unfurls, so append a query such as `?v=5` to the shared URL, or repost the link, after metadata changes.

## Browser restrictions

`BrowserGuard` blocks common DevTools keyboard shortcuts, right-click menus, text selection, and image dragging. A `Permissions-Policy: display-capture=()` response header disables page-initiated screen capture through the browser API, and print output is suppressed.

These are deterrents, not absolute protection. A website cannot disable DevTools opened through browser menus, operating-system screenshot tools, external capture software, or browser extensions.

## Code quality

TypeScript runs in strict mode with unused locals and parameters rejected. `npm run check` combines the type check and production build. `.editorconfig` keeps indentation, line endings, trailing whitespace, and final newlines consistent across editors.

The source is split by concern: App Router files in `app/`, reusable components grouped by role in `components/`, server-side helpers in `lib/`, and static assets in `public/`.

## Structure

```text
.editorconfig         Consistent spacing, line endings, and final newlines
app/                  App Router entry, metadata, global styles, and breakpoints
components/cards/     Individual bento cards and small card pieces
components/icons/     Brand and arrow icons, including the website globe
components/layout/    Portfolio grid and bento container
components/security/  Browser shortcut and capture deterrents
components/ui/        Reusable labels and remote image fallback
lib/api/              Lanyard and GitHub server-side data fetching
lib/config/           Site, icon, and link-embed constants
lib/data/             Social links, services, and tools
lib/types/            Shared TypeScript contracts
public/               Browser favicon assets
public/logos/         Tool logos
public/media/         Discord fallbacks and the moon embed thumbnail
```
