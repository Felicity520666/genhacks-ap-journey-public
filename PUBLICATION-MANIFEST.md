# Public submission copy manifest

This directory is a sanitized local copy prepared from the current working tree, including its approved uncommitted source and README changes. It is not a copy of the original Git repository: the original `.git` history, remotes, and configuration are absent.

## Included

- Current application source, runtime assets, build configuration, lockfile, required validation scripts, optional League server, and GitHub Pages workflow.
- Project README and selected submission/player/evaluation documentation.
- `docs/submission/thumbnail.png` and the eight curated submission screenshots.
- CC0 background music and UI sound effects, plus the attributed Music Room samples documented in `docs/audio/SOURCE_AND_LICENSES.md`. The unresolved courtyard ambience is excluded; optional courtyard/garden ambience is silent.
- Original AP Journey artwork and AI-generated artwork made for AP Journey, included under the creator's project-specific authorization. See [ARTWORK-PROVENANCE.md](docs/ARTWORK-PROVENANCE.md).

## Excluded

- The original `.git` directory, history, remote configuration, and personal Git settings.
- Local environment/configuration files, ignored `*.local` content, build outputs, dependencies, caches, system metadata, session material, and development-only screenshots.
- Source ZIPs, asset inboxes, recovery/implementation backups, unused prompt packs, and QA captures.
- Tool/execution-style UUID source references were removed from the optional avatar v4-v7 asset manifests; those fields are not used by the application.
- The unverified garden/courtyard audio, undocumented Pixel Break/afterword audio, and unused cough clips. Pixel Break and afterword cues use documented CC0 music and sound-effect alternatives in `src/data/audioManifest.ts`.
- Four identifiable third-party reference thumbnails (Proko head-drawing thumbnails, Origami.me crane diagram, and International Crane Foundation guide/video thumbnail). Their source links remain in the Art Studio; the images are not redistributed.
- The standalone Music Room page includes embedded sound samples and visible source/attribution links identifying CC BY 3.0 and CC0 1.0 material. The source pages and licenses were checked for this preparation; CC BY sample pitch/rate and gain changes are identified beside the credits. See `docs/audio/SOURCE_AND_LICENSES.md`.

## Rights and reuse boundary

The project creator authorized publication of original and AI-generated artwork created for AP Journey, subject to applicable generation-tool terms. This authorization is not an independent, file-by-file ownership or licensing audit. Publication of this project does not grant others permission to reuse its code or artwork; no root license has been added.

Audio attribution and source/license notes are retained for the bundled audio. The Freesound courtyard recording was removed because its redistribution license could not be verified from the available source evidence.

## Git identity

This is a fresh local repository with no inherited original Git history. Its `origin` points to `https://github.com/Felicity520666/genhacks-ap-journey-public.git`. Repository-local author and committer identity are configured as `Felicity520666 <219458094+Felicity520666@users.noreply.github.com>`. Both effective identities were verified; global Git settings were not changed.

## Deployment and GitHub Pages

The source copy retains the Pages workflow and documents the existing URL, `https://felicity520666.github.io/genhacks-ap-journey/`. A push to the new repository's default branch can trigger its own Pages workflow; this is separate from the existing deployment, which has not been changed. The new repository's remote was verified empty before the authorized initial publication.
