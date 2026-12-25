# AP Journey — Hana Mori Runtime Sprite Pack v001

This package turns the existing Hana Mori concept into three separate production-ready transparent character masters. The three images preserve one identity, one outfit, one apparent age, and one canvas size while providing meaningfully different actions.

## Character direction

Hana is an East Asian teenage student with a warm, confident presence. Her consistent identity anchors are her short black bob, turquoise hair clip, dark brown eyes, cream rolled-sleeve shirt, deep-teal cable-knit sweater vest, wide navy trousers, lavender watch, and white sneakers.

Her poses are designed for actual story use rather than as interchangeable portraits: she can explain an idea, celebrate progress, or offer practical help. The notebook pages are intentionally blank grid paper so the sprite does not bake a specific answer into future scenes.

## Included poses

| Pose key | Master file | Intended use |
| --- | --- | --- |
| `explaining` | `npc_hana_mori_casual_explaining_v001.png` | Tutoring, comparing work, study dialogue |
| `celebrate` | `npc_hana_mori_casual_celebrate_v001.png` | Correct answer, team result, encouragement |
| `offer-pencil` | `npc_hana_mori_casual_offer-pencil_v001.png` | Friendship, classroom help, supportive social scenes |

## Technical facts

- Each master is 1024×1536 RGBA PNG.
- Genuine transparent background with transparent corners and clean light, dark, warm-beige, and checkerboard inspection.
- Complete hair, fingers, notebook/pencil, trousers, and shoes.
- No written answer, school crest, UI, watermark, cast shadow, floor, or baked background.
- Canvas framing is intentionally retained so pose changes can share a stable baseline.

## Runtime handling

Keep the PNG masters unchanged in the project's art-direction/reference area. Runtime character art should be encoded as lossless-alpha WebP without cropping, trimming, rescaling, mirroring, recoloring, or normalizing individual pose bounds. Do not automatically insert Hana into story content as part of asset ingestion.
