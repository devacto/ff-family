# The Fourth Commandment & the Family

A single projected webpage for a Faith Foundations talk on the fourth commandment and the family — live at [ff-family.pages.dev](https://ff-family.pages.dev).

The page follows the outline of the article [Topic 30: The Fourth Commandment. The Family](https://opusdei.org/en/article/topic-30-the-fourth-commandment-the-family/) and teaches through verbatim quotations from the Catechism, Scripture, the popes, and the saints — each linked to its original document — with classic paintings anchoring every section. It is composed as full-viewport "movements" the speaker scrolls through on a projector, and closes on the sacraments: Reconciliation and the Eucharist as where the family draws its strength.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # static output in dist/ (postbuild prunes unreferenced originals)
npm run preview  # serve the built output
```

Built with [Astro](https://astro.build). Quotations live in `src/content/quotes/` and paintings in `src/content/art/` — both schema-validated at build time (a quote without its precise reference, or a painting without its license note, fails the build). Deployment: see `docs/deploy.md`.
