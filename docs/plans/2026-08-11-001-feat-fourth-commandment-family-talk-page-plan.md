---
title: Fourth Commandment Family Talk Page - Plan
type: feat
date: 2026-08-11
topic: fourth-commandment-family-talk-page
artifact_contract: ce-unified-plan/v1
artifact_readiness: implementation-ready
product_contract_source: ce-brainstorm
execution: code
---

# Fourth Commandment Family Talk Page - Plan

## Goal Capsule

- **Objective:** Ship an English, fully audience-facing one-page site at ff-family.pages.dev for the Friday 2026-08-15 Faith Foundations talk on the fourth commandment and the family — following the opusdei.org article's outline, quote-led, illustrated with classic paintings, ending on a sacraments capstone.
- **Product authority:** Victor (speaker and site owner). Review happens against the live URL; redeploys iterate until Friday.
- **Authority hierarchy:** this plan > repo conventions (the repo is fresh; this plan sets them). Product behavior is owned by the R-IDs; implementation mechanism by the KTDs.
- **Execution profile:** single branch, smoke-first verification (KTD6); no unit-test framework. Every unit ends with a live redeploy (KTD5) so the user can review at any moment.
- **Stop conditions:** stop and surface rather than guess when a quotation cannot be verified verbatim against its official text (R2), when no public-domain high-resolution file can be confirmed for any candidate painting of a section and fal.ai fallback would change the section's character (R10, R11), or when wrangler authentication turns out to be stale and needs an interactive `npx wrangler login`.
- **Tail ownership:** the calling pipeline owns simplify, review, commit, and PR after implementation.
- **Product Contract preservation:** Product Contract unchanged, except Outstanding Questions — both Deferred-to-Planning items are resolved by the Planning Contract (painting candidates and quote candidates are pinned per unit in U4/U5, final verification at implementation) and the section is removed as resolved.

---

## Product Contract

### Summary

A single projected webpage that walks a Faith Foundations audience through the Church's teaching on the fourth commandment and the family — section by section in the article's own order, taught through verbatim quotations from the Catechism, Pope Francis, and the saints, each section anchored by a classic painting — closing on a dedicated capstone: the sacraments as where the family draws its strength.

### Problem Frame

Victor gives a talk this Friday to a Faith Foundations class of professional men. What sets this formation apart is bringing the spiritual life — above all the sacraments — into the everyday of work, marriage, and raising children. The talk's content is set by the opusdei.org article on the fourth commandment and the family, but a printed article does not carry a room: the audience needs something on the screen that is beautiful and moving, where the Church's own words and great sacred art do the teaching while the speaker talks around them. The earlier pengampunan page proved the shape — quote-led, radically sourced, typography-first — but it was composed for a phone reader, not a projector.

### Key Decisions

- **Projected, fully audience-facing page — no speaker notes anywhere on it.** (session-settled: user-directed — chosen over speaker-notes and handout modes: the page is on screen for the whole room, and the speaker explains from the same text the audience reads.) Governs R1, R12.
- **English throughout, official texts quoted verbatim.** (session-settled: user-directed — chosen over Bahasa Indonesia or a mixed page: no translation work or risk, and it matches the article and the class.) Governs R2.
- **Article spine with a sacraments capstone.** (session-settled: user-directed — chosen over weaving the sacraments as a motif and over an everyday-first inversion: strict fidelity to the article, the sacraments get their own moment, and the talk ends on the Eucharist rather than on civil authorities.) Governs R3, R4, R7.
- **Brief closing mention of the wider fourth commandment.** (session-settled: user-directed — chosen over full coverage or omission: the article is followed faithfully while the weight stays on family and education.) Governs R6.
- **Live-URL review loop at ff-family.pages.dev.** (session-settled: user-directed — chosen over a local-only build: deploy via wrangler, review on the live URL, share the link with attendees afterward.) Governs R13.
- **One classic painting anchors each major section; generated imagery is fallback only.** (session-settled: user-approved — proposed with the density trade-off surfaced; confirmed: public-domain masterworks first, fal.ai only when a section has no fitting classic.) Governs R10, R11.
- **Reuse the pengampunan pattern, recomposed for projection.** The sibling project's learnings carry over — quote-led sections, every claim sourced, typography-first — while the composition changes from continuous essay flow to screen-sized movements. Governs R1, R9.

### Actors

- A1. **The audience** — professional Catholic men attending the Faith Foundations class; married or preparing for family life, engaged with work and the education of their children. They read the projected page while the talk is given.
- A2. **The speaker** — Victor; scrolls the page live and explains from the on-screen text, with no private notes.

### Requirements

**Page and projection**

- R1. The site is a single English page composed for projection: large type legible from the back of a room, high contrast, each section built as screen-sized movements — one thought, one quotation, one image at a time — that the speaker scrolls through.
- R2. Every quotation is verbatim from the official English text, with source name, precise reference, and a link to the original document online where one exists.

**Structure**

- R3. Sections follow the article's order: the commandment's place in the Decalogue → the personal and social significance of the family → the duties of children and parents → a brief closing on the wider fourth commandment → the sacraments capstone.
- R4. The opening section plants the grace theme — the family as the place where divine and human love interpenetrate — which the capstone resolves.
- R5. Within the duties section, the parents' responsibility to educate their children receives the fullest treatment, including education in the faith and leading children to the sacraments.
- R6. The Church-governance and civil-authority material appears as a brief closing mention only.
- R7. The capstone presents the sacraments as God's love manifested in our lives: Reconciliation as the first gift a husband gives his family, and the Eucharist — receiving Our Lord himself — as strength for the family.

**Quotations**

- R8. Quote sources span the Catechism (2196–2257), Pope Francis with special prominence (Amoris Laetitia, the family catechesis audiences), St. John Paul II (Familiaris Consortio), Vatican II (Gravissimum Educationis), Scripture, and the saints including St. Josemaría.
- R9. Doctrinal content is carried by quotations rather than paraphrase — the page teaches through the sources.

**Art**

- R10. Each major section is anchored by a classic painting chosen to be beautiful and moving — Murillo's The Holy Family with a Little Bird among them — sourced public-domain in high resolution.
- R11. Generated imagery (fal.ai) is used only when no fitting classic painting is found for a section.

**Register**

- R12. Framing text is short and written to the audience of professional men, connecting the teaching to everyday life — work, marriage, raising and educating children; the quotations are the substance.

**Deployment**

- R13. The site deploys to ff-family.pages.dev via wrangler; the live URL is the review surface before Friday and is shareable with attendees afterward.

### Key Flows

- F1. The talk
  - **Trigger:** Friday's class begins; the page is opened on the venue machine.
  - **Actors:** A1, A2
  - **Steps:** The speaker scrolls section by section in the article's order → each movement shows a heading, short framing, a quotation, and artwork → the talk closes on the sacraments capstone.
  - **Outcome:** The audience has read the Church's own words on the family and leaves with the sacraments as the practical takeaway.
  - **Covers:** R1, R3–R7, R12.
- F2. Review before Friday
  - **Trigger:** A build is deployed.
  - **Actors:** A2
  - **Steps:** Deploy via wrangler → Victor reviews at ff-family.pages.dev → feedback → redeploy.
  - **Outcome:** The page is talk-ready before Friday.
  - **Covers:** R13.
- F3. After the talk
  - **Trigger:** Attendees receive the URL.
  - **Actors:** A1
  - **Steps:** They reopen the page → follow quotation links to the original documents.
  - **Outcome:** The talk's sources remain available to the audience.
  - **Covers:** R2, R13.

### Acceptance Examples

- AE1. **Covers R1.** Given the page projected on a venue screen, when the audience reads from several meters away, then each movement is legible and no scroll position lands mid-thought between sections.
- AE2. **Covers R2, R9.** Given any doctrinal statement on the page, when a reader checks it, then a verbatim English quotation with source and reference carries it, linked to the original document where one exists.
- AE3. **Covers R7, R10.** Given the capstone, when the talk closes, then Reconciliation as the husband's first gift and the Eucharist as the family's strength have each been carried by at least one quotation, anchored by fitting artwork.

### Success Criteria

- Live at ff-family.pages.dev with time for review before Friday 2026-08-15.
- The projected page reads as beautiful and moving — art and typography, not walls of text — judged by Victor at the live URL.
- Victor can give the entire talk from the projected page alone.

### Scope Boundaries

- One talk page only — no slide-deck export, no printed handout, no multi-talk series site around it.
- No Bahasa Indonesia version.
- No presenter-notes view or speaker mode.
- No full treatment of Church-governance or civil-authority duties (brief mention only, per R6).

### Dependencies / Assumptions

- Talk length assumed 30–40 minutes; the page is sized so each section can be spoken to in a few minutes.
- The venue offers internet and a browser; the live URL is the projection medium.
- A Cloudflare account with Pages access and wrangler authentication is available on this machine.
- Short attributed quotations of official Church texts and Scripture require no permission; paintings are sourced from public-domain museum or Wikimedia open-access collections.
- The sibling project ../pengampunan is the design precedent (quote-led sections, schema-validated quote entries, typography-first styling) and its deploy notes are a reference for the Cloudflare setup.

### Sources / Research

- The article: opusdei.org/en/article/topic-30-the-fourth-commandment-the-family/ — outline and quotations fetched 2026-08-11. Sections: position in the Decalogue; personal and social significance of the family; duties of children and parents; other duties (Church, civil authorities). Bibliography: Catechism 2196–2257; Compendium of the Social Doctrine 209–214, 221–254, 377–383, 393–411; Amoris Laetitia; Familiaris Consortio; Gravissimum Educationis; Lumen Gentium 37; St. Josemaría (Holy Rosary, 5th Joyful Mystery; In Love with the Church).
- Design precedent: ../pengampunan — Astro 5 static site with schema-validated quote entries (source, reference, original-document URL) rendered by one Quote component, token-based typography-first CSS with light/dark schemes, section components, direct-upload deploys via `npx wrangler pages deploy dist`; key files read 2026-08-11.
- Murillo, The Holy Family with a Little Bird (c. 1650, Museo del Prado) — public domain; high-resolution image available via the Prado and Wikimedia Commons.
- Toolchain on this machine (checked 2026-08-11): Node v24.18.0 and npm 11.16.0 via nvm; wrangler not installed globally (use `npx wrangler`); wrangler OAuth config present at `~/Library/Preferences/.wrangler/config/default.toml`.

---

## Planning Contract

### Key Technical Decisions

- KTD1. **Astro 5 static site mirroring the ../pengampunan architecture.** Chosen over hand-written HTML (the quote/artwork systems want schema validation) and over heavier frameworks (no backend, no client interactivity needed). Components map to sections, content collections give quotes and artwork typed homes; the quote-collection pattern is proven in the sibling repo, while the artwork collection is new for this deliverable, following the same schema-plus-component shape. Node 24 is on the build machine. Serves R1, R13.
- KTD2. **Quotes are structured content entries rendered by one Quote component.** Inherited from the Product Contract's verbatim-sourcing decision (Governs R2) and pengampunan's proven schema: each entry carries the verbatim English text, source name, precise reference, and original-document URL when one exists. No translation fields — text is quoted, not translated. Schema validation makes R2 enforceable at build time. Serves R2, R8, R9.
- KTD3. **Projection-first composition: full-viewport movements with scroll snapping.** Each movement is a full-viewport block (heading or framing line, quotation, artwork) using CSS scroll-snap at proximity strictness so live scrolling settles on whole thoughts, with `prefers-reduced-motion` honored. The type scale is set for distance reading — quotation text roughly twice pengampunan's body size, generous contrast in both schemes, 16:9 landscape as the design target. Below a ~768px viewport (attendees revisiting on phones, F3) movements drop full-viewport height and scroll snapping for normal stacked scrolling at a phone-legible type scale. Quotation excerpts are capped at roughly 40–60 words per movement; a longer verbatim passage is split across consecutive movements rather than trimmed or shrunk, so R2's verbatim rule survives the type scale. Serves R1; AE1 is its acceptance test.
- KTD4. **Artwork is a second content collection; images are self-hosted and optimized.** Each entry carries title, image, and a required `alt` screen-reader description (distinct from the visible attribution caption); classic-painting entries also carry artist, year, museum/collection, source URL, and a public-domain license note, while a generated fallback entry (R11) instead records its generator and omits the licensing fields. The schema uses Astro's `image()` helper (`schema: ({ image }) => z.object({ image: image(), … })`) with image paths relative to the entry file — a plain string path would be neither resolved nor optimized — and one Artwork component renders through `<Image>` from `astro:assets`: full-bleed, small attribution caption, eagerly loaded (never lazy) so a movement's painting is already present when the speaker scrolls to it. Files are downloaded into the repo — no hotlinking, so the venue projection cannot break on a third-party host. Serves R10, R11.
- KTD5. **Direct-upload wrangler deploys to Cloudflare Pages project `ff-family`, first deploy in U1 and a redeploy closing every unit.** (session-settled: user-directed — inherited from the Product Contract's live-URL decision, which Governs R13; the how-level choice here is direct upload (`npx wrangler pages project create ff-family --production-branch=main`, then `npx wrangler pages deploy dist --project-name=ff-family --commit-dirty=true` — the non-interactive forms; the flagless shorthand prompts for input in a TTY the implementer does not have) rather than a repo-connected CI build — the repo has no remote, and per-unit direct deploys give the user the immediate live iterations they asked for.) Serves R13.
- KTD6. **Smoke and content-integrity verification instead of a unit-test framework.** The site has no application logic. Verification is: the build succeeds, both schemas validate every entry, external links resolve, the rendered page contains the required structure and texts, and the live URL serves the current build. Serves the Verification Contract.

### Assumptions

- Wrangler authentication is current — OAuth config exists on this machine; U1 verifies with `npx wrangler whoami` and surfaces to the user for an interactive `npx wrangler login` if stale (Goal Capsule stop condition).
- The Pages project name `ff-family` is available, yielding ff-family.pages.dev; if creation fails because the name is taken, stop and surface to the user — the exact URL is a settled decision, not the implementer's to rename.
- Exact quote excerpts are selected at implementation from the per-unit candidates and verified verbatim against the linked official English texts; a quotation that cannot be verified is replaced or dropped, never paraphrased (R2, R9).
- Painting files are confirmed public-domain and downloaded in high resolution at implementation from museum open-access or Wikimedia Commons; if no candidate for a section can be confirmed, the fal.ai fallback fires per R11 using the in-session fal.ai tools.
- The page carries share metadata (title, description, OG image) since the URL is sent to attendees afterward; the OG image is a simple typographic card, generated as part of U6.
- Roughly 12–20 movements across the five sections fits the 30–40 minute talk; content units keep within that envelope.

### High-Level Technical Design

```mermaid
flowchart TB
  QD[Quote entries in src/content/quotes] --> QC[Quote component]
  AD[Artwork entries in src/content/art] --> AC[Artwork component]
  AI[Painting files in src/assets/art] --> AC
  GC[Global CSS tokens] --> BL[Base layout]
  QC --> S1[Opening section]
  QC --> S2[Family section]
  QC --> S3[Duties section]
  QC --> S4[Church and society section]
  QC --> S5[Sacraments capstone]
  AC --> S1
  AC --> S2
  AC --> S3
  AC --> S4
  AC --> S5
  BL --> IX[index page]
  S1 --> IX
  S2 --> IX
  S3 --> IX
  S4 --> IX
  S5 --> IX
  IX --> D[dist/ via astro build]
  D --> CF[ff-family.pages.dev via npx wrangler pages deploy]
```

Each section is its own component composed of Movement blocks; the two content collections are the only channels through which doctrine (KTD2) and art (KTD4) enter the page. The deploy edge runs at the end of every unit (KTD5).

### Output Structure

Scope declaration, not a constraint — the implementer may adjust if a better layout emerges:

```text
astro.config.mjs
package.json
public/                      # favicon, og.png (U6)
src/
  content.config.ts          # quote + artwork schemas (KTD2, KTD4)
  content/
    quotes/                  # one YAML entry per quotation
    art/                     # one YAML entry per painting
  assets/art/                # self-hosted painting files (KTD4)
  components/
    Quote.astro
    Artwork.astro
    Movement.astro
    sections/
      Opening.astro
      Family.astro
      Duties.astro
      ChurchSociety.astro
      Sacraments.astro
  layouts/Base.astro
  styles/global.css
  pages/index.astro
docs/deploy.md               # wrangler project + deploy steps (U6)
```

---

## Implementation Units

### U1. Scaffold the Astro site, projection design system, and first live deploy

- **Goal:** A buildable Astro project with an English base layout, projection-first design tokens, and the skeleton page live at ff-family.pages.dev.
- **Requirements:** R1 (projection composition foundations), R13; KTD1, KTD3, KTD5.
- **Dependencies:** none.
- **Files:** `package.json`, `astro.config.mjs`, `src/layouts/Base.astro`, `src/styles/global.css`, `src/pages/index.astro` (skeleton), `public/favicon.svg`, `.gitignore`.
- **Approach:**
  1. Initialize Astro 5 static output; `lang="en"`; `site` set to `https://ff-family.pages.dev`; mirror ../pengampunan's Base layout head structure (meta, OG tags, theme-color).
  2. Design tokens in `global.css` per KTD3: distance-reading type scale, high-contrast palette with `prefers-color-scheme` variants, full-viewport movement primitives with proximity scroll-snap and `prefers-reduced-motion` fallback, visible focus styles.
  3. Add wrangler as a devDependency (avoids npx's install prompt in a non-interactive shell); verify auth (`npx wrangler whoami`); create the Pages project (`npx wrangler pages project create ff-family --production-branch=main`); build and deploy the skeleton (`npx wrangler pages deploy dist --project-name=ff-family --commit-dirty=true`).
- **Patterns to follow:** `../pengampunan/src/layouts/Base.astro`, `../pengampunan/src/styles/global.css` (token structure, scheme handling, focus floor).
- **Execution note:** Scaffolding/config; prefer build-and-render smoke verification over unit coverage. If `whoami` shows stale auth, stop and surface for interactive login (Goal Capsule stop condition).
- **Test scenarios:**
  - Build produces `dist/index.html`; no client JavaScript bundles in output.
  - Rendered head has `lang="en"`, an English title and description, and OG tags.
  - Movement primitive renders full-viewport at a 16:9 desktop viewport; scroll-snap rules present, disabled under `prefers-reduced-motion`.
  - `https://ff-family.pages.dev` returns HTTP 200 serving the deployed skeleton.
- **Verification:** `npm run build` succeeds; live URL check passes; rendered HTML inspected against the scenarios.

### U2. Quote and artwork content systems

- **Goal:** Schema-validated quote and artwork collections rendered by single Quote and Artwork components, proven with seed entries.
- **Requirements:** R2, R8, R9, R10; KTD2, KTD4. Covers AE2 (mechanism).
- **Dependencies:** U1.
- **Files:** `src/content.config.ts`, `src/content/quotes/` (2–3 seed entries), `src/content/art/` (1 seed entry), `src/assets/art/` (seed painting file), `src/components/Quote.astro`, `src/components/Artwork.astro`.
- **Approach:**
  1. Quote schema: `text`, `source`, `ref` required; `url` optional per R2's "where one exists". Component renders large-type blockquote with citation line and external link — sized per KTD3, not pengampunan's inline scale; excerpts obey KTD3's 40–60-word movement cap.
  2. Artwork schema per KTD4: `title`, `image` (Astro `image()` helper, path relative to the entry file), required `alt` screen-reader description; classic-painting entries also require `artist`, `year`, `museum`, `source_url`, `license`; a generated entry (R11 fallback) instead records its generator and omits the licensing fields. Component renders through `<Image>` from `astro:assets`, eager-loaded, full-bleed, with the attribution caption.
  3. Seed with Murillo's The Holy Family with a Little Bird (downloaded, attributed) and two capstone-adjacent quotes to prove both pipelines end to end; seeds are real production entries kept by U4/U5, not throwaways.
- **Patterns to follow:** `../pengampunan/src/content.config.ts` (glob YAML loader + zod), `../pengampunan/src/components/Quote.astro` (getEntry by id, figure/blockquote/figcaption shape).
- **Test scenarios:**
  - A quote entry missing `ref` fails the build with a schema error; same for a classic-painting art entry missing `license` and for any art entry missing `alt`.
  - A quote entry with `url` renders an anchor; one without renders the citation with no dead link.
  - The artwork component emits an optimized `astro:assets` image, eager-loaded, with the entry's `alt` attribute and visible attribution (artist, title, museum).
  - Seed entry external URLs resolve.
- **Verification:** Build-time validation passes on seeds; deliberately broken entries fail; rendered output inspected; redeploy closes the unit (KTD5).

### U3. Page structure: five sections composed as movements

- **Goal:** The index page composed as the talk's arc — five sections in the article's order, each a series of full-viewport movements, each leading into the next.
- **Requirements:** R1, R3, R4 (structural placement); F1 (structural level).
- **Dependencies:** U1.
- **Files:** `src/components/Movement.astro`, `src/components/sections/Opening.astro`, `src/components/sections/Family.astro`, `src/components/sections/Duties.astro`, `src/components/sections/ChurchSociety.astro`, `src/components/sections/Sacraments.astro` (placeholder movements), `src/pages/index.astro`.
- **Approach:**
  1. One h1 title movement opening the page; each section root is an h2 movement; movements inside a section use h3 or unheaded framing per content shape.
  2. Sections in R3's order; each section's final movement leads into the next; in-page anchors per section for direct navigation during the talk.
  3. Movement component owns the full-viewport/snap behavior from U1's primitives so sections stay declarative.
- **Patterns to follow:** `../pengampunan/src/components/Stage.astro` (section wrapper with labelled heading and anchor), recomposed for viewport-sized blocks.
- **Test scenarios:**
  - Rendered page contains the five sections in R3's order with their anchors resolving.
  - Exactly one h1; section roots are h2; heading outline is well-formed.
  - Each section's last movement contains a visible lead into the next section.
  - At a 16:9 viewport every movement fits one screen without mid-thought cuts (AE1 structural check).
- **Verification:** Rendered HTML inspected against R3; viewport smoke at 1920×1080; redeploy closes the unit (KTD5).

### U4. Content: opening, the family, and the duties of children and parents

- **Goal:** Full English content for the first three sections — framing lines, verbatim quotations, and anchoring paintings.
- **Requirements:** R2, R4, R5, R8, R9, R10, R12. Quotes flow through U2. Covers AE2 for these sections.
- **Dependencies:** U2, U3.
- **Files:** `src/components/sections/Opening.astro`, `src/components/sections/Family.astro`, `src/components/sections/Duties.astro`, `src/content/quotes/` entries, `src/content/art/` entries, `src/assets/art/` files.
- **Approach:**
  1. Opening (R4): the fourth commandment as the hinge between love of God and love of neighbor; the family where divine and human love interpenetrate. Quote candidates: CCC 2197; CCC 2205 (the family as image of the Trinity's communion); Amoris Laetitia 11 or 121.
  2. Family significance: CCC 2207 ("family life is an initiation into life in society"), CCC 2208, Amoris Laetitia on the family as good news.
  3. Duties of children: CCC 2215 (filial piety and gratitude), CCC 2218 (support in old age), Col 3:20 or Eph 6:1–3, Pope Francis General Audience on the fourth commandment (Ten Commandments catechesis, 19 September 2018).
  4. Duties of parents with education fullest (R5): CCC 2221–2223, 2226; Gravissimum Educationis 3 (parents the first and foremost educators); Familiaris Consortio 36; Amoris Laetitia 259 or 263 (education chapter); St. Josemaría, Christ Is Passing By 27 (parents as friends of their children); leading children to the sacraments as part of education in piety.
  5. Painting candidates (final choice and public-domain verification at implementation; one per section): Opening — Murillo, The Holy Family with a Little Bird (Prado; user-named) or Murillo, The Heavenly and Earthly Trinities (National Gallery London). Family — Jan Steen, The Feast of St Nicholas (Rijksmuseum) or Chardin, Saying Grace (Louvre). Duties — Rembrandt, The Return of the Prodigal Son (Hermitage) or Georges de La Tour, The Education of the Virgin (Frick).
- **Execution note:** Content-first unit; every quotation copied verbatim from the linked official English source at authoring time, never from memory — the proof is the rendered page read against R2/R9.
- **Test scenarios:**
  - Covers AE2: every doctrinal statement in these sections is carried by a Quote-component citation with a resolving link where one exists.
  - The opening plants R4's grace theme in its framing text.
  - The education movement group is the largest within Duties (R5) and includes leading children to the sacraments.
  - Each of the three sections renders exactly one Artwork entry with attribution.
  - Framing lines stay short (R12) — no movement is a wall of text; quotation excerpts respect KTD3's 40–60-word cap, with longer verbatim passages split across consecutive movements.
- **Verification:** Content checklist against R2, R4, R5, R12; build, schema, and link checks pass; redeploy and spot-check live.

### U5. Content: church and society close, and the sacraments capstone

- **Goal:** The brief wider-duties close and the capstone that lands the talk — Reconciliation as the husband's first gift, the Eucharist as the family's strength.
- **Requirements:** R2, R6, R7, R8, R9, R10, R12. Covers AE2, AE3.
- **Dependencies:** U2, U3, U4 — U4's painting selection is finalized first so the Prodigal Son appears exactly once (per this unit's approach).
- **Files:** `src/components/sections/ChurchSociety.astro`, `src/components/sections/Sacraments.astro`, `src/content/quotes/` entries, `src/content/art/` entries, `src/assets/art/` files.
- **Approach:**
  1. Church and society (R6): one to two movements only. Candidates: filial spirit toward the Church with St. Josemaría on love for the Pope (In Love with the Church), and Mt 22:21 for the civil sphere. Painting candidates: Masaccio, The Tribute Money (Brancacci Chapel) or Perugino, Delivery of the Keys (Sistine Chapel).
  2. Capstone — Reconciliation (R7): God's love reaching the family through the sacrament; the husband who goes to confession first gives his family a father in the state of grace. Quote candidates: CCC 1441, CCC 1468 (reconciliation's effects), Evangelii Gaudium 3 (God never tires of forgiving), Pope Francis on confession from the family catecheses.
  3. Capstone — Eucharist (R7): CCC 1324 (source and summit), Familiaris Consortio 57 (the Eucharist as the very source of Christian marriage), Amoris Laetitia 318 (family Eucharist). Closing movement returns to the opening's grace theme (R4 resolution) and ends the page on the Eucharist.
  4. Painting candidates: Reconciliation — Rembrandt, The Return of the Prodigal Son (Hermitage; coordinate with U4 so it appears exactly once, in whichever section serves it better). Eucharist — Juan de Juanes, The Last Supper (Prado) or Fra Angelico, Institution of the Eucharist (San Marco).
- **Execution note:** Content-first unit; verbatim-at-authoring rule as U4. The capstone framing sentences for "first gift" and "strength for the family" are the speaker's own framing (R7 language) — keep them as framing lines, with the doctrine carried by the citations.
- **Test scenarios:**
  - Covers AE3: Reconciliation and the Eucharist each carried by at least one quotation and anchored by artwork.
  - Church-and-society section is at most two movements (R6).
  - The Prodigal Son painting appears exactly once across the whole page.
  - The final movement is the Eucharist close, and its framing echoes the opening's grace theme (R4).
  - Covers AE2 for these sections; all links resolve.
- **Verification:** Content checklist against R6, R7, R12; build, schema, and link checks pass; redeploy and spot-check live.

### U6. Launch polish, whole-page verification, and final deploy

- **Goal:** Whole-page integrity at projection and share quality, deployment documented, final build live.
- **Requirements:** Sweep of R1–R13; Success Criteria; AE1 full check.
- **Dependencies:** U4, U5.
- **Files:** `public/og.png`, `README.md`, `docs/deploy.md`, touch-ups across components and styles.
- **Approach:**
  1. Full-page pass at 1920×1080, 1366×768, and a phone width (390×844, per KTD3's mobile fallback): every movement legible, no mid-thought snaps (AE1), images crisp. Weight budget: each painting served at ≤ ~2560px width and roughly 500 KB, total page transfer ≤ ~6 MB, checked against the built `dist/`. A throttled-network scroll-through at speaking pace shows no blank or half-loaded movement (eager loading per KTD4).
  2. Share metadata: OG title/description and a simple typographic `og.png` card; confirm the URL previews well when pasted into WhatsApp.
  3. Link sweep over every quotation and artwork source URL; attribution check on every painting.
  4. `docs/deploy.md`: project creation, deploy command, the redeploy loop, and a pre-talk note — confirm the venue display's resolution/aspect ratio before Friday and rerun the projection smoke at that resolution if it differs materially from 16:9; README describing the project.
  5. Final `npm run build` + `npx wrangler pages deploy dist`.
- **Test scenarios:**
  - Link sweep returns success for every external URL in the built page.
  - Every artwork entry renders attribution; every quote renders source and reference.
  - The live URL serves the final build; OG preview shows title, description, and card image.
  - Rendered page passes the AE1 projection smoke at both target viewports and the phone-width check (stacked scrolling, legible type).
  - Built page weight is within budget (paintings ≤ ~500 KB each, total ≤ ~6 MB); throttled-network scroll-through shows no blank movements.
- **Verification:** All checks pass; Definition of Done gates below.

---

## Verification Contract

| Gate | Command / check | Proves |
|---|---|---|
| Build | `npm run build` | Site compiles; quote and artwork schemas (KTD2, KTD4) validate every entry |
| Content integrity | Link sweep over built output (curl per external URL) | R2 quotation links and artwork source URLs resolve |
| Structure | Inspect built `index.html` | R3 section order, single h1, `lang="en"`, OG tags, anchors resolve |
| Projection smoke | `npm run preview` at 1920×1080, 1366×768, and 390×844 | AE1 — movements legible, no mid-thought snaps; phone width stacks legibly (KTD3) |
| Page weight | Inspect built `dist/` sizes; throttled scroll-through | Paintings ≤ ~500 KB each, total ≤ ~6 MB; no blank movements at speaking pace (KTD4) |
| Live | `curl -I https://ff-family.pages.dev` after deploy | R13 — live URL serves the current build |
| Art licensing | Inspect every `src/content/art/` entry | R10 — each classic painting carries museum/source URL and a public-domain license note; a generated entry (R11) records its generator instead |

No unit-test framework (KTD6). A deliberately invalid quote or artwork entry must fail the build — that negative check is part of U2's scenarios.

---

## Definition of Done

- All six units complete in dependency order; every R-ID satisfied or explicitly listed in Scope Boundaries.
- `npm run build` clean; both schemas enforced; link sweep passes.
- AE1, AE2, AE3 verified against the rendered page.
- Every quotation verbatim-verified against its linked official English text at authoring time.
- Every classic painting public-domain-verified with attribution rendered; any generated image (R11) marked with its generator; every artwork entry carries a screen-reader `alt` description.
- ff-family.pages.dev serves the final build.
- `docs/deploy.md` documents the wrangler project and redeploy loop.
- No dead-end or experimental code left in the tree from abandoned approaches.
- The plan file itself is unchanged by execution — progress is derived from git.
