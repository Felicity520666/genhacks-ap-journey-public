# Public staging release readiness

## Decision

**GO for the authorized initial commit and push.** No critical build, runtime-asset, privacy, or redistribution blocker remains. The unresolved courtyard ambience has been removed and its optional courtyard/garden playback is silent. The observations below are non-critical and should remain visible to reviewers.

This report records checks completed in the fresh staging repository before its first commit. The original private repository, its Git history and remote, global Git configuration, and existing Pages deployment were not modified.

## Copy, identity, and publication scope

- Staging directory: `../genhacks-ap-journey-public-staging/`
- The staging repository has no inherited commits or Git pointers to the original repository. Its initial branch is `main`.
- Repository-local identity is `Felicity520666 <219458094+Felicity520666@users.noreply.github.com>` for both author and committer. Global Git configuration was not changed.
- `origin` is configured as `https://github.com/Felicity520666/genhacks-ap-journey-public.git`; the remote was confirmed empty before publication.
- The publication set includes the current source, required build/configuration files, documentation, runtime assets, and eight curated screenshots plus the thumbnail. `node_modules/` and `dist/` are ignored and excluded.
- The creator authorized public distribution of the AP Journey artwork created under their direction with AI tools, subject to applicable tool terms. This is project-specific authorization, not a file-by-file ownership claim or a license for others to reuse the art.
- Verified CC0 background music and UI effects remain. Music Room credits identify the CC BY 3.0 creators, sources, and license links, and describe the embedded sample pitch/rate and gain adjustments. The unresolved Freesound courtyard track is excluded. See `docs/audio/SOURCE_AND_LICENSES.md`.

## Validation

- `npm ci` — passed using the lockfile.
- `PAGES_BASE_PATH=/genhacks-ap-journey/ npm run build -- --mode pages` — passed.
- `npm run check:i18n` — passed for 11 locales and 149 UI keys per locale. The checker still reports existing English-match review candidates, missing authored bundles in two study areas, and inline-text candidates; no new localized copy was introduced by this release preparation.
- `npm run test:guardian-rendering` — passed, including unsafe HTML handling.
- `npm run test:league` — passed, 4/4 tests.
- Runtime audio check — all 24 manifest paths exist in both `public/` and the production `dist/`; Music Room credits and the change note are present in the built page.
- Privacy/credential scan — 313 candidate text files scanned after embedded base64 payloads were excluded from heuristic matching; no personal email other than the configured GitHub noreply address, personal filesystem paths, or credential patterns were found.
- Screenshot metadata — all nine submission PNGs were checked; none contains EXIF or PNG text metadata chunks.
- Git ignore and size audit — only `node_modules/` and `dist/` are ignored. There are 3,945 publication candidate files (about 631 MB total); no individual candidate exceeds 50 MiB.

## Non-critical observations

- `npm audit --omit=dev` reports four low-severity findings in nested KaTeX 0.16.47 dependencies (GHSA-238p-pmpm-9mq7). The Guardian renderer sets `trust: false`, and its focused test passes. No dependency changes were made because dependency upgrades were out of scope.
- The production build succeeds with existing large-chunk warnings: the standalone Music Room page is about 4.35 MB and the main JavaScript bundle about 3.39 MB. No performance refactor was made.
- The localization checker passes but exposes existing review/fallback candidates as listed above. Review those separately; they are not changes introduced here.

## Pages behavior

The copied Pages workflow is preserved and uses GitHub's configured base path. A push to the new repository's default branch can trigger its own Pages workflow/deployment. This is separate from the existing `https://felicity520666.github.io/genhacks-ap-journey/` deployment, which remains unchanged. The README continues to link to the existing URL.

## Publication handoff

The exact publication set is available for review in the staging repository. The initial commit and a normal, non-force push to the configured `origin` were expressly authorized. Do not modify or repoint the original repository's deployment as part of this handoff.
