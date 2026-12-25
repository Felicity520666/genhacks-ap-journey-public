# AP Journey — Protagonist Prom Classic Formal Pack v001

This package supplies one alternate classic-formal prom sprite for each of the four stable player appearance IDs. Together with the earlier prom-modern pack, it creates a meaningful two-look wardrobe choice rather than a simple recolor.

## Scope

- Four 1024×1536 transparent PNG masters.
- Four pixel-identical lossless-alpha WebP runtime candidates.
- Stable identity mapping for childF01, childF02, childM01, and childM02.
- Coordinated, realistic high-school prom clothing at the same formality level.
- No story, save-schema, reward, ownership, currency, localization, or route changes are implied.

## Art direction

- childF01: dusty lavender-blue tea-length dress, midnight-navy ribbon and flats.
- childF02: muted marigold tea-length dress, deep-emerald ribbon and flats.
- childM01: forest-green waistcoat, cream shirt, muted-gold tie, navy trousers.
- childM02: rust/copper waistcoat, pale-blue shirt, navy tie and trousers.

The classic set is deliberately different from the modern set:

| Appearance | Modern option | Classic option |
| --- | --- | --- |
| childF01 | Navy wide-leg jumpsuit | Lavender-blue tea-length dress |
| childF02 | Emerald wide-leg jumpsuit | Marigold tea-length dress |
| childM01 | Forest-green jacketed suit | Forest-green waistcoat separates |
| childM02 | Navy jacketed suit | Rust waistcoat separates |

There are no logos, starfield fabrics, fantasy motifs, wedding elements, or red-carpet styling.

## Important integration rule

These are clothing variants of the existing stable protagonist identities. Do not create new character IDs, remap the Character Creator, or overwrite casual, school-uniform, or prom-modern sprites. Register the classic variants for future wardrobe selection only.

## Package contents

- masters/: transparent PNG source masters.
- runtime_candidates/: lossless-alpha WebP files ready for runtime copying.
- ASSET_MANIFEST.csv: exact stable-ID and filename mapping.
- PROM_WARDROBE_PAIRING.md: intended relationship between modern and classic sets.
- CODEX_ASSET_INGESTION_PROMPT.md: complete scoped integration prompt.
- PREVIEW_PROM_CLASSIC_FORMAL_4_IDENTITIES.png: four-character lineup.
- ALPHA_QA_PROM_CLASSIC_FORMAL.png: checkerboard, white, dark, and beige inspection sheet.
- SHA256SUMS.txt: package-file checksums, excluding the checksum file itself.

## QA summary

- All masters and runtime candidates are exactly 1024×1536.
- Every canvas corner is fully transparent.
- PNG-to-WebP absolute pixel error is zero for every asset.
- Hair, fingers, dress hems, trouser hems, and shoes remain complete.
- Visual inspection on checkerboard, white, near-black, and warm beige found no baked rectangle, green spill, matte halo, floor, or cast shadow.
