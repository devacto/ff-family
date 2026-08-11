# Deploying ff-family.pages.dev

The site is a static build deployed to Cloudflare Pages by direct upload — no repo connection.

## One-time setup (already done)

```bash
npx wrangler pages project create ff-family --production-branch=main
```

Requires wrangler authentication (`npx wrangler whoami` to check; `npx wrangler login` if stale — interactive, owner-side).

## The redeploy loop

```bash
npm run build
npx wrangler pages deploy dist --project-name=ff-family --branch=main --commit-dirty=true
```

`--branch=main` makes the deployment production so it serves at the apex https://ff-family.pages.dev (deploys from a feature branch without it become previews on a hashed subdomain). `--commit-dirty=true` skips the uncommitted-changes prompt so the command runs non-interactively.

## Before the talk on Friday

- Open https://ff-family.pages.dev on the venue machine and scroll the whole page once — this also warms the CDN cache.
- Confirm the venue display's resolution/aspect ratio; if it differs materially from 16:9 (e.g., 4:3), run `npm run preview` at that resolution beforehand and check that no movement clips.
- Fallback if venue internet fails: `npm run build && npm run preview` on the speaker's laptop serves the identical page locally.
