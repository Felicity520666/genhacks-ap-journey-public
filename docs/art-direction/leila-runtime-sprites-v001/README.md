# AP Journey — Leila Runtime Sprite Pack v001

This package replaces the previously deferred Leila transparent candidates with three separate production-ready transparent character masters. The three images preserve one identity, one outfit, one apparent age, and one canvas size while providing distinct dialogue functions.

## Character direction

Leila is a warm, thoughtful teenage student. Her consistent identity anchors are her warm medium-brown skin, dark brown eyes, small beauty mark, long dark-brown side braid with loose curls, pale-sage leaf hair clip, cream collared shirt, sage-green cardigan with brown buttons, charcoal wide trousers, dark brown loafers, and closed brown notebook.

The pack addresses the earlier runtime limitation directly: no diffuse baked glow, colored matte, floor, or background has been retained around the character.

## Included poses

| Pose key | Master file | Intended use |
| --- | --- | --- |
| `listening` | `npc_leila_casual_listening_v001.png` | Everyday dialogue, introductions, attentive listening |
| `explaining` | `npc_leila_casual_explaining_v001.png` | Tutoring, presenting an observation, study discussion |
| `thinking` | `npc_leila_casual_thinking_v001.png` | Working through a difficult idea, reflection, decision scenes |

## Technical facts

- Each master is 1024×1536 RGBA PNG.
- Genuine transparent background with transparent corners and clean light, dark, warm-beige, and checkerboard inspection.
- Complete curls, braid, fingers, notebook, trousers, and shoes.
- No readable answer, school crest, UI, watermark, cast shadow, floor, glow, or baked background.
- Canvas framing is intentionally retained so pose changes can share a stable baseline.

## Runtime handling

Keep the PNG masters unchanged in the project's art-direction/reference area. Runtime character art should be encoded as lossless-alpha WebP without cropping, trimming, rescaling, mirroring, recoloring, or normalizing individual pose bounds. Do not automatically insert Leila into story content as part of asset ingestion.
