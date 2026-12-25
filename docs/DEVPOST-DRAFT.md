# AP Journey — Your story. Your school. Your calculus journey.

## Inspiration

Calculus can be difficult to stay motivated for when learning feels like disconnected worksheets. AP Journey asks what studying mathematics might feel like when progress, choices, friendships, and mistakes belong to one continuing story.

## What it does

AP Journey is an educational visual novel built around all eight AP Calculus AB units. Players create a character, move through a childhood learning story, take an entrance assessment, join one of five fictional schools, build relationships, explore campus, and prepare for final examinations. Each school has its own guardian and teaching personality, while every guardian supports the complete curriculum.

Reviewed hints, examples, and original practice work without an AI model. On a local computer, players may opt into a real guardian conversation powered by Ollama and Qwen2.5 1.5B. Generated answers are labeled and kept separate from reviewed offline material.

## How we built it

The client uses React, TypeScript, Vite, and React Router. Typed story data, curriculum, schools, localization, and save migrations are separated from presentation. Versioned browser storage preserves progression and settings. The guardian service constructs a school-, unit-, and language-aware system prompt and sends bounded conversation context to Ollama on localhost.

The game ships in 11 languages, with English as the default and right-to-left support for Arabic. Character, uniform, scene, and continuity assets are integrated through stable identities so a player's appearance remains consistent across story stages.

## Why it is different

- Story-driven learning rather than a stand-alone worksheet.
- Five school identities and teaching approaches within one shared curriculum.
- Eleven interface languages.
- Local, opt-in AI with no API key, account, or paid inference service.
- Prepared offline learning that is honestly distinguished from generated output.
- Versioned saves and migration support for an evolving hackathon project.

## Challenges and lessons

The hardest part was not adding a chat box. It was maintaining continuity across story state, art, curriculum, saves, eleven locales, five personalities, mobile layout, failure states, and an optional model that may not be installed. A small local model also makes honest disclosure essential: successful inference does not guarantee a correct calculus explanation.

## Verified results

- Production TypeScript/Vite build passed.
- Localization validation passed for all 11 locales.
- 440 guardian/unit/locale prompt configurations passed.
- All five guardians produced real local-model responses.
- The current browser check passed school-to-guardian mapping, eight-unit access, model detection, generated response display, and 390×844 overflow checks.
- All four optional League server integration tests passed.

The detailed evaluation and remaining verification debt are recorded in `docs/EVAL.md`. No educational-outcome claim is made.

## Built with

React · TypeScript · Vite · React Router · localStorage · Node.js · Ollama · Qwen2.5 1.5B

## Suggested three-minute demo

1. Explain the motivation and create a character.
2. Show the childhood choice and five-school placement system.
3. Tour campus, wardrobe, and the eight-unit Study Hub.
4. Ask the enrolled guardian to correct an intentional calculus mistake and follow up in the same conversation.
5. Turn off local AI and show the reviewed offline hint and practice path.
6. Switch language and demonstrate the mobile layout.
7. Close with the architecture, evaluation results, and honest local-model limitations.
