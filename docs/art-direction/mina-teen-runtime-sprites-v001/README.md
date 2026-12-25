# AP Journey — Mina Teen Runtime Sprites v001

This package contains three production-ready teen-age sprites for **the existing Mina character** in AP Journey.

## Identity continuity

These are not a new NPC. They are the same Mina already present in the childhood story, naturally aged from roughly 11 to roughly 15.

Continuity anchors intentionally preserved:

- East Asian identity, warm-brown eyes, and recognizable facial structure
- straight black bob, grown only slightly longer
- lavender-pink hair clip on the same side
- plum-purple outer layer, cream top, deep-teal trousers
- mint-green pouch/notebook and woven friendship bracelet
- coral-and-cream sneakers

The outfit is school-neutral so Mina is not silently assigned to one of the five schools.

## Masters

| Pose | Master | Intended use |
| --- | --- | --- |
| Listening | `masters/npc_mina_teen_casual_face-right_listening_v001.png` | ordinary dialogue, relationship callbacks, supportive scenes |
| Explaining | `masters/npc_mina_teen_casual_face-right_explaining_v001.png` | shared study, comparing strategies, tutoring dialogue |
| Determined | `masters/npc_mina_teen_casual_face-right_determined_v001.png` | exam preparation, academic challenge, competition setup |

All masters are 1024×1536 RGBA PNGs on the same full canvas. They use a stable foot baseline and genuine transparency.

## Runtime rules

1. Preserve the repository's existing stable Mina identity/ID exactly. Do not create a second Mina ID.
2. Keep all accepted childhood Mina assets. Add these as the teen/casual age-stage variants.
3. Convert the three masters to lossless-alpha WebP without trimming, cropping, resizing, padding, mirroring, recoloring, or changing canvas placement.
4. Suggested runtime filenames are listed in `ASSET_MANIFEST.csv`.
5. This package is for scoped asset ingestion only. Do not add story scenes, change saves or schemas, issue rewards, alter audio, or modify localization.
6. Do not use CSS mirroring in LTR or RTL.

## Verification material

- `PREVIEW_MINA_TEEN_3_POSES.png` shows the three poses on a warm neutral ground.
- `ALPHA_QA_MINA_TEEN_3_POSES.png` shows every pose on checkerboard, white, near-black, and warm-beige backgrounds.
- `SHA256SUMS.txt` covers every package file except itself.
- `CODEX_ASSET_INGESTION_PROMPT.md` is the complete scoped integration instruction.

## 中文说明

这是现有 Mina 自然长大后的高中版本，不是新角色。请保留儿童 Mina 和原有稳定 ID，只在 teen/casual 年龄阶段登记这三张图。本包只做素材入库，不改剧情、存档结构、奖励、音乐或翻译。
