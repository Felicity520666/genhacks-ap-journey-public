# AP Journey — Theo Laurent Runtime Sprite Pack v001

This package turns the existing Theo Laurent concept into three separate production-ready transparent character masters. The three images preserve one identity, one outfit, one apparent age, and one canvas size while providing meaningfully different actions.

## Character direction

Theo is a healthy, confident, sociable teenager with albinism. His visual trait is represented respectfully and is not intended to make him frail, mystical, or defined only by a medical condition. His photography interest gives him a life outside calculus scenes.

## Included poses

| Pose key | Master file | Intended use |
| --- | --- | --- |
| `greeting` | `npc_theo_laurent_casual_greeting_v001.png` | Friendly introduction, listening, general dialogue |
| `camera` | `npc_theo_laurent_casual_camera_v001.png` | Photography club, campus events, social scenes |
| `celebrate` | `npc_theo_laurent_casual_celebrate_v001.png` | Correct answer, team result, encouragement |

## Technical facts

- Each master is 1024×1536 RGBA PNG.
- Genuine transparent background; transparent corners and clean checkerboard inspection.
- Complete hair, fingers, props, trousers, and shoes.
- No text, school crest, UI, watermark, cast shadow, floor, or baked background.
- Canvas framing is intentionally retained so pose changes can share a stable baseline.

## Runtime handling

Keep the PNG masters unchanged in the project's art-direction/reference area. Runtime character art should be encoded as lossless-alpha WebP without cropping, trimming, rescaling, mirroring, recoloring, or normalizing individual pose bounds. Do not automatically insert Theo into story content as part of asset ingestion.
