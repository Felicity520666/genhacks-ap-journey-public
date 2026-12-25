# AP Journey Art Batch V003

This batch supports school-life routes, residence choices, social events, and inventory gameplay.

## Runtime placement

- Convert or export `backgrounds/*.png` to 1600x900 WebP, then copy to `public/assets/backgrounds/`.
- Resize optimized copies of `items/*.png` for runtime, keeping the supplied transparent masters; copy runtime files to `public/assets/items/`.
- Keep `characters/jun_park_three_pose_concept_v001.png` as a pose and identity reference. Produce separate transparent single-pose sprites before runtime use.

## Suggested behavior

- `item_study_notebook_v001.png`: review or wrong-answer log; never present it as an exam cheat sheet.
- `item_graphing_calculator_v001.png`: practice tool and calculator-section item; generic, with no real-world brand.
- `item_friendship_bracelet_v001.png`: relationship gift or friendship-event reward.
- `item_energy_snack_v001.png`: modest Energy recovery.
- `item_camera_v001.png`: Theo photography quest item.
- `item_lucky_pencil_v001.png`: collectible or small one-time confidence bonus; not magical.

## Scene roles

- `bg_school_club_fair_v001.png`: club selection and extracurricular route.
- `bg_boarding_residence_common_room_v001.png`: boarding-school social and study events.
- `bg_after_school_cafe_v001.png`: friendship, tutoring, and low-stakes choice scenes.

Do not add all rewards automatically. Each item should come from a clear choice, correct-answer milestone, shop cost, or relationship event.
