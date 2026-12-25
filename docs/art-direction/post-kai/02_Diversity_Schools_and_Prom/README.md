# AP Journey Art Batch V002

This batch expands gameplay without replacing any existing art.

## Runtime placement

- Copy `ui/*.png` to `public/assets/ui/`.
- Convert or export `backgrounds/*.png` to 1600x900 WebP before copying to `public/assets/backgrounds/`.
- Keep `uniforms/*.png` as design references; do not ship the sheets as runtime sprites.
- Keep `characters/*_concept_*.png` as identity and pose references. Create separate transparent, single-pose runtime sprites before integration.

## Asset mapping

- `ui_entrance_exam_pass_v001.png`: entrance-exam access or result reward.
- `ui_school_choice_v001.png`: school selection and admission route.
- `ui_wardrobe_v001.png`: wardrobe and uniform customization.
- `ui_prom_invitation_v001.png`: prom/formal event unlock.
- `ui_style_token_v001.png`: cosmetic-only Style Token currency.
- `theo_laurent_three_pose_concept_v001.png`: upbeat white Canadian student with albinism; photography and event-planning role. Do not portray him as frail, magical, or defined only by albinism.
- `hana_mori_three_pose_concept_v001.png`: Japanese-Canadian AP study partner with three distinct interaction poses.
- `bg_school_prom_gym_v001.png`: realistic school-gym prom; leave the open floor for sprites.
- `bg_youth_boutique_salon_v001.png`: clothing and hairstyle choice location.
- `uniforms_standard_three_schools_concept_v001.png`: left-to-right Evergreen, Maplewood, Dawnbridge.
- `uniforms_elite_two_schools_concept_v001.png`: left Asterwave, right Meridian. Prestige comes from tailoring and fabric, not fantasy motifs.

## Identity rule for the four protagonists

Do not generate older protagonist sprites from a verbal description. Use the exact four existing Character Creator source sprites as image references so face shape, eye shape, hairline, skin tone, and signature hair details remain stable across child, entrance-exam, high-school, and prom ages.
