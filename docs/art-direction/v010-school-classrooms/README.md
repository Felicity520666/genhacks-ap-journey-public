# AP Journey — Five-School Calculus Classrooms v001

This package contains one coherent AP Calculus classroom background for each of the five schools. They share the same camera family, morning light, visual-novel painting style, blank central display, actor staging space, and dialogue-panel safe area.

## Contents

| School | Stable school ID | Master file | Runtime target |
| --- | --- | --- | --- |
| Evergreen School | `qinghe` | `bg_qinghe_calculus_classroom_master_v001.png` | `bg_qinghe_calculus_classroom_v001.webp` |
| Maplewood School | `maplewood` | `bg_maplewood_calculus_classroom_master_v001.png` | `bg_maplewood_calculus_classroom_v001.webp` |
| Dawnbridge School | `dawnbridge` | `bg_dawnbridge_calculus_classroom_master_v001.png` | `bg_dawnbridge_calculus_classroom_v001.webp` |
| Asterwave School | `asterwave` | `bg_asterwave_calculus_classroom_master_v001.png` | `bg_asterwave_calculus_classroom_v001.webp` |
| Meridian School | `meridian` | `bg_meridian_calculus_classroom_master_v001.png` | `bg_meridian_calculus_classroom_v001.webp` |

## Art-direction guardrails

- Five distinct schools, one coherent world.
- Standard schools differ through palette, furniture, and architectural character.
- Elite schools feel more refined through materials, organization, and proportion—not fantasy decoration.
- No characters, embedded text, school names, formulas, UI, stars, galaxies, or magical effects.
- The blank board can safely receive code-rendered content later.
- The lower foreground is intentionally open for sprites and the dialogue panel.

## Runtime handling

The PNG files are source masters at 1672×941. Do not stretch them. The integration process should make a centered 16:9 crop only if required, then encode 1600×900 WebP runtime files under `public/assets/backgrounds/`. Keep this ZIP and the source masters unchanged.

The user should not manually sort these files. Put the unopened ZIP in the project root and give Codex the bootstrap instruction supplied separately.
