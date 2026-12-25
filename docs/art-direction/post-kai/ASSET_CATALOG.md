# V006.3 Post-Kai Asset Catalog

The original archive remains the source of truth. Source masters are preserved here with their archive-relative folders. Runtime files are optimized copies only.

## Character and wardrobe references

| Source filename | Runtime filename | Purpose | Status | Remaining processing |
|---|---|---|---|---|
| `leila_everyday_stance_concept_v001.png` | — | Leila identity and everyday-pose reference | Reference-only | Export a clean, single-pose transparent sprite if later needed. |
| `leila_everyday_transparent_candidate_v002.png` | — | Possible Leila everyday sprite candidate | Deferred | Remove the large brown/green glow halo and validate clean alpha before runtime use. |
| `leila_explaining_transparent_candidate_v002.png` | — | Possible Leila explaining sprite candidate | Deferred | Remove the large brown/green glow halo and validate clean alpha before runtime use. |
| `leila_explaining_math_concept_v001.png` | — | Leila teaching-pose reference | Reference-only | Export a clean single-pose transparent sprite. |
| `leila_three_age_progression_concept_v001.png` | — | Leila age-progression reference | Reference-only | Separate and validate each age before any runtime use. |
| `leila_five_school_uniforms_concept_v001.png` | — | Leila five-school uniform reference | Reference-only | Separate individual looks; preserve school identity/order. |
| `leila_four_prom_looks_concept_v001.png` | — | Leila formal-look reference | Reference-only | Separate individual looks; no prom integration in V006.3. |
| `theo_laurent_three_pose_concept_v001.png` | — | Theo identity, photography, and event-planning reference | Reference-only | Export separate transparent single-pose sprites. Keep Theo confident, realistic, and not defined only by albinism. |
| `hana_mori_three_pose_concept_v001.png` | — | Hana AP-study-partner pose reference | Reference-only | Export separate transparent single-pose sprites and remove sheet-level glow. |
| `jun_park_three_pose_concept_v001.png` | — | Jun identity and interaction-pose reference | Reference-only | Export separate transparent single-pose sprites. |
| `uniforms_standard_three_schools_concept_v001.png` | — | Standard uniform reference: Evergreen, Maplewood, Dawnbridge | Reference-only | Separate individual uniform designs only when protagonist source sprites are available. |
| `uniforms_elite_two_schools_concept_v001.png` | — | Elite uniform reference: Asterwave, Meridian | Reference-only | Keep future uniforms realistic and academic; no fantasy motifs. |

## System UI

| Source filename | Runtime filename | Purpose | Status | Remaining processing |
|---|---|---|---|---|
| `ui_wardrobe_v001.png` | `/assets/ui/ui_wardrobe_v001.png` | Wardrobe/customization system icon | Runtime-ready | 256px maximum-dimension optimized PNG; not yet attached to new gameplay. |
| `ui_style_token_v001.png` | `/assets/ui/ui_style_token_v001.png` | Cosmetic-only style-token icon | Runtime-ready | 256px optimized PNG; no currency logic added. |
| `ui_school_choice_v001.png` | `/assets/ui/ui_school_choice_v001.png` | School selection/admission icon | Runtime-ready | 256px optimized PNG; no route changes. |
| `ui_entrance_exam_pass_v001.png` | `/assets/ui/ui_entrance_exam_pass_v001.png` | Entrance-exam access/result icon | Runtime-ready | 256px optimized PNG; no exam logic added. |
| `ui_prom_invitation_v001.png` | `/assets/ui/ui_prom_invitation_v001.png` | Future formal-event unlock icon | Runtime-ready | 256px optimized PNG; no prom logic added. |

## Inventory items

| Source filename | Runtime filename | Purpose | Status | Remaining processing |
|---|---|---|---|---|
| `item_study_notebook_v001.png` | `/assets/items/item_study_notebook_v001.png` | Review and wrong-answer log; never an exam cheat sheet | Runtime-ready | 512px optimized PNG; acquisition/use UI remains future work. |
| `item_graphing_calculator_v001.png` | `/assets/items/item_graphing_calculator_v001.png` | Generic practice and calculator-section tool | Runtime-ready | 512px optimized PNG; no brand or automatic grant. |
| `item_friendship_bracelet_v001.png` | `/assets/items/item_friendship_bracelet_v001.png` | Relationship gift or event reward | Runtime-ready | 512px optimized PNG; reward event remains future work. |
| `item_energy_snack_v001.png` | `/assets/items/item_energy_snack_v001.png` | Modest Energy recovery item | Runtime-ready | 512px optimized PNG; consumable logic remains future work. |
| `item_camera_v001.png` | `/assets/items/item_camera_v001.png` | Theo photography-quest item | Runtime-ready | 512px optimized PNG; no NPC quest added. |
| `item_lucky_pencil_v001.png` | `/assets/items/item_lucky_pencil_v001.png` | Non-magical collectible or small one-time Confidence bonus | Runtime-ready | 512px optimized PNG; bonus logic remains future work. |

## Environment backgrounds

Each source was center-cropped from 1672×941 to an exact 16:9 area of 1664×936, then resized to 1600×900 WebP without stretching.

| Source filename | Runtime filename | Purpose | Status | Remaining processing |
|---|---|---|---|---|
| `bg_youth_boutique_salon_v001.png` | `/assets/backgrounds/bg_youth_boutique_salon_v001.webp` | Clothing and hairstyle-choice location | Runtime-ready | Registered only; no route or story node connected. |
| `bg_school_prom_gym_v001.png` | `/assets/backgrounds/bg_school_prom_gym_v001.webp` | Realistic school-gym formal event | Runtime-ready | Registered only; no prom content added. |
| `bg_school_club_fair_v001.png` | `/assets/backgrounds/bg_school_club_fair_v001.webp` | Club selection and extracurricular scene | Runtime-ready | Registered only; no club route added. |
| `bg_boarding_residence_common_room_v001.png` | `/assets/backgrounds/bg_boarding_residence_common_room_v001.webp` | Boarding residence social/study scene | Runtime-ready | Registered only; no residence route changed. |
| `bg_after_school_cafe_v001.png` | `/assets/backgrounds/bg_after_school_cafe_v001.webp` | Friendship, tutoring, and low-stakes choice scene | Runtime-ready | Registered only; no story node connected. |

## Blocked protagonist dependency

The archive does not contain the exact original transparent Character Creator source sprites for the four selectable protagonists. Entrance-exam, high-school, uniform, customization, age-progression, and prom variants are blocked until those four originals are supplied. Do not approximate them from descriptions, screenshots, Leila, Theo, Hana, or Jun.
