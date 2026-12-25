# AP Journey — Protagonist Prom Modern Formal Pack v001

This package supplies one production-ready modern-formal prom sprite for each of the four stable player appearance IDs. It is a balanced baseline set for future prom and wardrobe gameplay, not a complete outfit-choice system by itself.

## Scope

- Four 1024×1536 transparent PNG masters.
- Four pixel-identical lossless-alpha WebP runtime candidates.
- Stable identity mapping for `childF01`, `childF02`, `childM01`, and `childM02`.
- A restrained, realistic high-school prom dress code shared across all four characters.
- No story, save-schema, reward, wardrobe-issuance, localization, or route changes are implied.

## Art direction

- `childF01`: midnight-navy tailored wide-leg jumpsuit with lavender detail.
- `childF02`: deep emerald tailored wide-leg jumpsuit with warm-gold detail.
- `childM01`: forest-green relaxed suit, cream shirt, muted-gold accent, navy trousers.
- `childM02`: navy relaxed suit, pale-blue shirt, rust/copper accent, charcoal trousers.

The four looks are intentionally coordinated without being duplicates. They are realistic, age-appropriate, and suitable for the existing school-gym prom background. They contain no logos, starfield fabric, fantasy motifs, wedding styling, or red-carpet styling.

## Important integration rule

These are clothing variants of the existing stable protagonist identities. Do not create new character IDs and do not remap the Character Creator. Do not replace casual or school-uniform sprites. Register these assets for future prom/wardrobe use only.

## Package contents

- `masters/`: transparent PNG source masters.
- `runtime_candidates/`: lossless-alpha WebP files ready for runtime copying.
- `ASSET_MANIFEST.csv`: exact stable-ID and filename mapping.
- `CODEX_ASSET_INGESTION_PROMPT.md`: complete scoped integration prompt.
- `PREVIEW_PROM_MODERN_FORMAL_4_IDENTITIES.png`: four-character lineup.
- `ALPHA_QA_PROM_MODERN_FORMAL.png`: checkerboard, white, dark, and beige inspection sheet.
- `SHA256SUMS.txt`: package-file checksums, excluding the checksum file itself.

## QA summary

- All masters and runtime candidates are exactly 1024×1536.
- All files contain genuine alpha transparency.
- PNG-to-WebP absolute pixel error is zero for every asset.
- Hair, fingers, trouser hems, and shoes remain complete.
- Visual inspection on checkerboard, white, near-black, and warm beige found no baked rectangle, green spill, matte halo, floor, or cast shadow.
- One `childM01` canvas corner contains alpha 1/255, visually transparent; it is retained consistently in the lossless WebP.
