# AP Journey — Mina Five-School Uniforms v001

This package contains five production-ready teen uniform sprites for **the existing Mina identity** in AP Journey: one uniform for each stable school ID.

## Purpose

The earlier Mina teen casual pack supplies expressive casual poses. This package supplies one consistent, calm listening pose in each school uniform so Mina can appear in school-aware scenes without changing identity, scale, or baseline.

Mina's established identity remains unchanged:

- East Asian teen with warm-brown eyes
- straight shoulder-skimming black bob
- lavender-pink hair clip on the same side
- woven friendship bracelet
- same face, age, anatomy, stance, and screen-right orientation in all five files

Mina wears tailored trousers in every school. This follows her established practical trouser-based style and avoids changing her presentation merely because she enters a uniform scene.

## Stable school mapping

| Stable school ID | Uniform palette | Master |
| --- | --- | --- |
| `qinghe` | deep navy, forest-green piping, white shirt, green tie | `masters/npc_mina_teen_uniform_qinghe_face-right_listening_v001.png` |
| `maplewood` | deep burgundy, white shirt, burgundy tie, subtle charcoal plaid | `masters/npc_mina_teen_uniform_maplewood_face-right_listening_v001.png` |
| `dawnbridge` | charcoal, muted mustard-gold piping/tie, restrained grey plaid | `masters/npc_mina_teen_uniform_dawnbridge_face-right_listening_v001.png` |
| `asterwave` | deep navy, pale-blue piping, silver-grey tie, charcoal trousers | `masters/npc_mina_teen_uniform_asterwave_face-right_listening_v001.png` |
| `meridian` | deep charcoal, muted purple piping, lavender tie, charcoal trousers | `masters/npc_mina_teen_uniform_meridian_face-right_listening_v001.png` |

The elite uniforms are more precisely tailored, not fantastical. There are no stars, galaxies, glitter, luminous fabrics, or celestial motifs.

## Technical properties

- exactly five 1024×1536 RGBA PNG masters
- genuine transparent backgrounds
- full canvases preserved; no trimming or cropping
- consistent foot baseline and character scale
- no embedded text, school initials, or generated crest approximations
- no CSS or baked-image mirroring

## Integration rules

1. Discover and preserve the repository's existing stable Mina character ID.
2. Do not create a duplicate Mina identity.
3. Do not overwrite Mina's childhood or teen-casual sprites.
4. Register these under Mina's teen/uniform variants, keyed by the five stable school IDs above—not translated display names.
5. Convert each master to lossless-alpha WebP without resizing, trimming, padding, mirroring, or recoloring.
6. This is scoped asset ingestion only: no story, schema, save, reward, localization, school-selection, uniform-issuance, or audio changes.

## Included verification material

- `PREVIEW_MINA_FIVE_SCHOOL_UNIFORMS.png`
- `ALPHA_QA_MINA_FIVE_SCHOOL_UNIFORMS.png`
- `ASSET_MANIFEST.csv`
- `CODEX_ASSET_INGESTION_PROMPT.md`
- `SHA256SUMS.txt`

## 中文说明

这是同一个高中 Mina 的五校制服版本，不是五个不同人物。五张图的人脸、发夹、手链、姿势、比例和脚底线保持一致，只根据稳定学校 ID 更换真实校服。高级学院也没有星空、银河或发光元素。本包只入库素材，不自动改剧情或给 Mina 分配学校。
