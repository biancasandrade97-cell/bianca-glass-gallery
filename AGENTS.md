<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All projects come from `src/data/projects.ts` (typed in `src/data/types.ts`); categories from `src/data/categories.ts`. Pages never hardcode project cards — single source keeps Home, Cases and the modal in sync.
- Real cases use explicit typed project objects in the shared project list, with `demo: false` to hide demo-only labels and `fit: "contain"` when artwork must remain uncropped — supplied content must not inherit generated placeholder sections.
- Behance-linked cases store their verified gallery URL in `Project.sourceUrl` and omit unknown years, descriptions and credits; the modal links to the complete original without inventing a local narrative.
- Personal info (brand, e-mail, socials) lives in `src/config/site.ts`; empty values render visible placeholders, never fake links.
- Cases open in `CaseModal` (Radix Dialog) driven by `useCaseViewer(list)`; pass the list currently on screen so prev/next follows the active filter. No per-project routes.
- Case media is a typed `CaseBlock` union in `src/data/types.ts`, rendered only by the figure components in `src/components/case/`. Add a new media kind as a union member plus its own figure component and a `CaseBlockView` case — never as raw JSX inside a page or a seed. A looping video plays muted and only when the user has not asked for reduced motion.
- Desktop mosaic layout comes from `computeMosaicLayout` in `src/lib/projects.ts`: each row sums to 12 columns, lead card sets the aspect ratio and followers stretch — avoids accidental gaps for any project count.
- Visual primitives keep their historical `src/components/scrapbook/` paths, but render the modern glass system; do not reintroduce paper, tape, doodles or rotated cards.
- Motion uses framer-motion with `MotionConfig reducedMotion="user"` at the root. Card and modal images share `case-image-${project.id}` layout IDs inside the root `LayoutGroup`; preserve this pairing when changing the case viewer.
- Read the reduced-motion preference through `usePrefersReducedMotion` in `src/lib/use-prefers-reduced-motion.ts`, never framer-motion's `useReducedMotion` — that one is resolved while the page is still rendered on the server, where the preference is always false, and never re-renders, so a reduced-motion visitor keeps the animated markup.
- An animated cover (GIF, or animated WebP converted from a video) is a normal `CaseImage` with `animated: true` plus a `poster` (static frame or real cover art). Every cover site resolves it through `coverSrc` in `src/lib/cover.ts`, which swaps in the poster when reduced motion is on — an animated image cannot be paused from code.
- Brand symbols render through `BrandSymbol` (paths in `symbol-paths.ts`, generated from the owner's design-system SVGs) with `fill=currentColor` and a site tone — shapes stay exact while colors follow the site tokens. Place them in a full-width `relative` wrapper so they can bleed off the viewport (root clips overflow-x).
- Rules for pages/filters/layout are covered by `src/test/portfolio.test.ts`; run `bunx vitest run` after changing them.
