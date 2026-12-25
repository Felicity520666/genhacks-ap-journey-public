# AP Journey — Jun Park Runtime Sprite Pack v001

This package turns the existing Jun Park concept into three separate production-ready transparent character masters. The three images preserve one identity, one outfit, one apparent age, and one canvas size while providing meaningfully different story actions.

## Character direction

Jun is an East Asian teenage student with a thoughtful, grounded personality and an easy team presence. His consistent identity anchors are his thick softly wavy black hair, dark brown eyes, rust-orange open zip jacket, muted slate-blue T-shirt, charcoal trousers, black rectangular watch, and navy-and-white sneakers.

His poses support both academic and social scenes. Study sheets contain only faint non-semantic marks so no specific question or answer is baked into the character art. The calculator is generic and unbranded.

## Included poses

| Pose key | Master file | Intended use |
| --- | --- | --- |
| `compare-notes` | `npc_jun_park_casual_compare-notes_v001.png` | Checking two approaches, noticing an inconsistency, study reflection |
| `calculator-explain` | `npc_jun_park_casual_calculator-explain_v001.png` | Explaining a calculation, tutoring, classroom discussion |
| `high-five` | `npc_jun_park_casual_high-five_v001.png` | Team encouragement, friendship, successful collaboration |

## Technical facts

- Each master is 1024×1536 RGBA PNG.
- Genuine transparent background with transparent corners and clean light, dark, warm-beige, and checkerboard inspection.
- Complete hair, fingers, papers/calculator, trousers, and shoes.
- No readable academic answer, brand, school crest, UI, watermark, cast shadow, floor, or baked background.
- Canvas framing is intentionally retained so pose changes can share a stable baseline.

## Runtime handling

Keep the PNG masters unchanged in the project's art-direction/reference area. Runtime character art should be encoded as lossless-alpha WebP without cropping, trimming, rescaling, mirroring, recoloring, or normalizing individual pose bounds. Do not automatically insert Jun into story content as part of asset ingestion.
