# Operations

## Project locations

- Source: `https://github.com/DrewWalsh/site-design-library`, production branch `master`.
- Local workspace: `C:\Users\Drew\Documents\ChatGPT\Design Library`.
- Hetzner serves https://designs.drewwalsh.com/.
- Tigris bucket: `drew-site-design-library`, reference objects under `references/`.
- Public image origin: `https://drew-site-design-library.t3.tigrisfiles.io`.
- Static Vue 3/Vite app. No backend service, database, dedicated volume, or runtime secrets.

## Build and release

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm test
```

The build generates metadata and public reference packages, checks TypeScript, and builds both gallery and isolated specimen entry points. Published reference images and complete ZIPs are served directly from Tigris. The artifact contains the download index and permanent redirects for legacy ZIP URLs. Built preview pages supply per-specimen metadata, with `preview.html` as the fallback.

Push the tested changes to `master`. GitHub Actions checks and packages the release. Hetzner verifies and activates the approved artifact. Compare [the live revision](https://designs.drewwalsh.com/version.json) with the pushed commit and check [the site](https://designs.drewwalsh.com/). For recovery, use the publisher’s previous verified release or revert the change on `master` and verify the new release.

After a release, open the gallery, a design inspector, a direct specimen deep link, and a comparison. Check `/catalogue.json`, a public source package, one font, and a Tigris reference image. Check a representative original and ZIP request at its direct Tigris URL. Verify actual browser behavior as well as HTTP responses; there is no backend health endpoint to probe.

## Refresh reference images

Run `pnpm dev` in one terminal. Captures use fresh contexts, reduced motion, fixed viewports, a fixed locale/timezone, and deterministic fixtures. The capture command leaves readiness unchanged except that previously ready designs become `needs-review`.

```powershell
$env:DESIGN_IDS = '27'
pnpm capture
Remove-Item Env:DESIGN_IDS
```

Omit `DESIGN_IDS` to capture all 112. `PREVIEW_URL` can point to the production preview server instead of port 5173. Windows uses installed Edge by default; other platforms use Playwright Chromium. `BROWSER_CHANNEL` can override the channel. Four JPEGs per package are written locally and ignored by Git; provenance JSON is tracked.

Inspect the changed images and run the relevant tests. Once satisfactory, set the design's status to `ready`. Source hashes include the component, tokens, preview shell, routing/storage helper, and asset manifests; line endings are normalized. Shared changes invalidate every affected capture. A ready design with stale metadata fails the build.

## Publish images to Tigris

```sh
pnpm refs:stage
node C:/Codex/tools/codex-utility-scripts/node/tigris-upload.mjs --root . --manifest .work/tigris-upload.json --upload --concurrency 6 --cli C:/Users/Drew/.bun/bin/tigris.exe --cache-control "public, max-age=31536000, immutable"
pnpm refs:publish
pnpm catalogue
```

Only the fictional reference images are public. Object names include the image checksum; changed images get new URLs. `refs:publish` downloads and checks every selected remote image before updating metadata. Use `DESIGN_IDS` for a targeted refresh. The bucket is accessed through the existing CLI login; never put credentials in this repository.

The manifest uploader is in [codex-utility-scripts](https://github.com/DrewWalsh/codex-utility-scripts). On another computer, adjust the utility and CLI paths. Avoid recursive uploads with Tigris CLI 3.12.0 on Windows: they duplicate the source directory and preserve backslashes in object keys. Public reads use the dedicated public-content domain above; the S3 API domain requires authenticated requests.

`pnpm refs:fetch` restores local copies from published URLs and verifies their SHA-256 checksums. It does not require write credentials. Keep old referenced objects while deployed releases still use them; no automatic deletion task is configured.

## Assets

See `ASSETS.md`, `COMMERCIAL_ASSETS.md`, `public/fonts/manifest.json`, `public/art/manifest.json`, and `public/art/commercial-manifest.json`. The commercial manifest records nineteen images hosted under `assets/commercial/` in the same Tigris bucket, including licensed photographs and labelled generated illustrations. Manifests contain provenance and checksums; font licenses are bundled. Keep published references and rendered assets consistent. The original local asset manifest participates in the shared capture hash; each specimen’s commercial asset URL is included in its component hash.

## Public references and ZIP builds

The GitHub repository is public. Original material is MIT, with separate photo/font notices. `pnpm build` validates 112 metadata records, typechecks, builds Vite, omits hosted capture copies, checks published ZIP receipts, and writes static gallery, guide, inspector, and preview HTML plus crawler indexes. No SSR server or backend is needed.

`scripts/build-packages.ts` uses an explicit file allowlist, checks asset bytes against manifests, includes local fonts/images and screenshots, preserves exact originals under `reference/`, and emits `.work/downloads/index.json` with size and SHA-256. Use `pnpm downloads:build` when publishing changed packages. It reuses verified local assets and restores missing ones from Tigris into `.work/download-assets/`. Publish only changed ZIPs to the public delivery bucket at `objects/<sha256>.zip`. Verify anonymous SHA-256 and length, then update `published-downloads.json` before running the frontend build. The reusable path-safe ZIP adapter also lives in codex-utility-scripts/node/zip-archive.mjs.

`scripts/prepare-agent-pages.ts` adds readable static content to the same Vue mount points and emits robots.txt, sitemap.xml, llms.txt and llms-full.txt. Serve the generated inspector files before the SPA fallback. Preview specimens retain noindex because their fictional business copy should not appear as real businesses in search; inspector pages and all source/reference links remain crawlable. Missing download files return 404 rather than the gallery HTML.

After changing ZIP composition, run `pnpm downloads:build`, verify and publish the changed artifacts, run `pnpm build`, then enable `CHECK_LOCAL_ARCHIVES=1` for the archive integrity test. Build at least one extracted starter. After changing crawler pages, run the JavaScript-disabled tests. Verify the deployed ZIP MIME type, archive checksum, anonymous repository access and bot-user-agent responses.
