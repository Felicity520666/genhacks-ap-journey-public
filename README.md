# AP Journey

![AP Journey](docs/submission/thumbnail.png)

### Learn through play. Grow through learning.

**An interactive educational visual novel that transforms AP Calculus AB preparation into a personalized school-life adventure.**

[Play AP Journey](https://felicity520666.github.io/genhacks-ap-journey/)

## Overview

AP Journey is a 2D educational visual novel that combines AP Calculus AB learning with character development, interactive storytelling, school life, and meaningful player choices.

Rather than separating education from entertainment, AP Journey brings them together. Players begin their journey in childhood, develop their interests, enter a school, build friendships, explore campus life, customize their appearance, and gradually strengthen their mathematical understanding.

Every player has the opportunity to create a different journey while working toward a shared academic goal.

## Inspiration

Learning mathematics can sometimes feel repetitive, isolated, and disconnected from everyday life. Traditional worksheets and practice platforms are valuable, but they do not always provide the motivation, emotional engagement, or sense of personal progress that makes learners want to return.

AP Journey was created to explore a different question:

**What if preparing for an AP exam could feel like living an adventure rather than completing another assignment?**

The project brings together education, storytelling, visual art, personal growth, and interactive technology to make learning a more engaging experience.

## Significance and Educational Impact

AP Journey is built around the idea that learning and enjoyment do not have to compete with each other.

Its purpose is not simply to reward players for answering mathematics questions correctly. Instead, it integrates academic learning into a broader experience in which players can develop their identities, make decisions, explore their interests, and work toward long-term goals.

The project aims to:

- Make calculus more approachable and less intimidating.
- Encourage intrinsic motivation through storytelling and personal progression.
- Connect mathematical concepts with meaningful interactive experiences.
- Give learners greater control over their learning journey.
- Encourage understanding, reflection, and improvement rather than memorization alone.
- Make educational technology more accessible through multilingual support and free learning resources.
- Demonstrate how game design can complement traditional education.

AP Journey is designed to support students with different learning preferences and levels of confidence. Players can explore the story, practise independently, review previous learning, or seek additional guidance when needed.

Ultimately, AP Journey explores how educational games can become experiences that students genuinely want to participate in, rather than activities they feel obligated to complete.

## Key Features

### A Personalized Life Journey

- Create and customize your own character.
- Experience an interactive childhood prologue.
- Take an entrance examination and enter one of five schools.
- Make story and study choices that influence saved progression.
- Develop friendships and experience school-life events.
- Progress toward a mock final examination, endings, and an optional epilogue.

### School Life and Campus Exploration

Explore a school environment that extends beyond the classroom, including campus spaces, residence navigation, social activities, and opportunities for character customization.

The experience combines academic progression with everyday school life, allowing players to enjoy moments of exploration and relaxation alongside their studies.

### Character Customization and Visual Identity

AP Journey features project-specific character artwork, school identities, environments, outfits, hairstyles, and visual storytelling assets.

Players can personalize their appearance through supported wardrobe and hairstyle combinations, helping them develop a stronger connection with their character throughout the journey.

The visual system is designed to preserve character identity and appearance consistency across different scenes and activities.

### AP Study Hub

The AP Study Hub provides a dedicated learning environment that can be accessed directly from the title screen without beginning the main story.

Learning activities are organized across all eight AP Calculus AB units:

| Unit | Topic |
| --- | --- |
| 1 | Limits and Continuity |
| 2 | Differentiation: Definition and Fundamental Properties |
| 3 | Differentiation: Composite, Implicit, and Inverse Functions |
| 4 | Contextual Applications of Differentiation |
| 5 | Analytical Applications of Differentiation |
| 6 | Integration and Accumulation of Change |
| 7 | Differential Equations |
| 8 | Applications of Integration |

The Study Hub includes topic-based practice, original guided activities, reviewed hints, examples, a mixed checkpoint, and links to additional educational resources.

AP Journey is an educational prototype designed to complement existing AP preparation resources rather than replace a complete AP course.

## Five Schools, Five Guardians

Each school has its own visual identity and guardian, representing a different approach to mathematical reasoning.

| School | Guardian | Teaching Approach |
| --- | --- | --- |
| Evergreen School | Sprig | Patterns and nearby values |
| Maplewood School | Maple | Slopes and concrete change |
| Dawnbridge School | Sol | Intervals, signs, and turning points |
| Asterwave School | Aster | Rates, units, and accumulation |
| Meridian School | Vector | Graphs, geometry, and slope fields |

These guardians reflect the idea that students can approach the same mathematical concept through different perspectives.

## Optional AI-Powered Learning

AP Journey includes an optional local AI tutoring system powered by Ollama and the Qwen 2.5 1.5B model.

The guardians are designed to support:

- Progressive mathematical hints.
- Attempted-solution review.
- Worked explanations.
- Multi-message learning conversations.
- Original AP-style practice prompts.
- Different approaches to mathematical reasoning.

The system runs locally without requiring a paid API, API key, or hosted inference service.

AI-generated responses are clearly identified and may contain mathematical or language errors. Learners should verify important work.

### Learning Without AI

AP Journey remains playable without an AI model.

Its default learning mode provides reviewed topic hints, examples, practice questions, story-based learning activities, and external educational resources.

The hosted version uses this learning mode, ensuring that players can access the core educational experience without installing an AI model or paying for an AI service.

## Accessibility and Multilingual Support

Education should be accessible to learners from different linguistic backgrounds.

AP Journey supports 11 languages:

- English
- Simplified Chinese
- Traditional Chinese
- Spanish
- Brazilian Portuguese
- French
- German
- Hindi
- Arabic
- Korean
- Japanese

English is the default language for new players. Arabic also supports right-to-left layout.

The project includes responsive layouts, browser-based progress saving, language settings, audio controls, and save export/import functionality.

## Design Philosophy

AP Journey was developed around five principles:

**Learning through play.** Educational content should feel like a meaningful part of the experience rather than an interruption.

**Personalization.** Players should be able to develop their own identities, preferences, and learning journeys.

**Progress over perfection.** Mistakes and challenges are opportunities to learn and improve.

**Accessibility.** Core learning activities should remain available without paid AI services.

**Creativity.** Mathematics, storytelling, visual art, and technology can coexist within a single educational experience.

## Development and Creative Ownership

AP Journey was independently conceived and led by Felicity Yan as a GenHacks project.

The original concept, educational direction, gameplay structure, school identities, character concepts, narrative direction, visual design requirements, and development decisions were driven by the creator.

AI-assisted tools were used to support implementation, artwork production, debugging, localization, and testing throughout development.

The project represents a creator-led process of turning an original educational game concept into an interactive, playable experience through iterative design, development, and testing.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React 19 | Interactive user interface |
| TypeScript | Application logic and type safety |
| React Router | Navigation and scene transitions |
| Vite | Development and production builds |
| CSS | Visual styling and responsive layouts |
| Browser localStorage | Persistent player progress |
| Ollama | Optional local AI inference |
| Qwen 2.5 1.5B | Optional guardian tutoring model |
| Node.js | Validation and optional League room server |
| GitHub Actions | Automated build and deployment |
| GitHub Pages | Static game hosting |

## Project Structure

```text
src/            Application source code
public/assets/  Runtime artwork and media
scripts/        Build and localization validation
docs/           Project documentation and asset credits
server/         Optional local room server
```

## Getting Started

### Play Online

Visit:

https://felicity520666.github.io/genhacks-ap-journey/

Select **New Game** to begin your story, **Continue** to resume a saved journey, or **AP Study Hub** to start learning immediately.

### Run Locally

Node.js 22.12 or a newer Node 22 release is recommended.

```bash
npm ci
npm run dev -- --host 127.0.0.1
```

Open the Vite URL displayed in the terminal.

To start the optional League room server, run the following command in a separate terminal:

```bash
npm run dev:league
```

### Enable Local AI Guardians

Install Ollama from https://ollama.com/ and download the supported model:

```bash
ollama pull qwen2.5:1.5b
```

Keep Ollama running at its default local address:

```text
http://127.0.0.1:11434
```

Open AP Journey locally, enter the Study Hub, expand the guardian chat, and select **Check local AI**.

The model is approximately 1 GB and is never downloaded automatically by the game.

Local AI is available only when the application is opened through localhost or 127.0.0.1.

## Deployment

AP Journey uses GitHub Actions to build and deploy its static application to GitHub Pages.

The existing workflow runs on pushes to the default branch and supports manual workflow dispatch.

For a local Pages-compatible production build:

```bash
PAGES_BASE_PATH=/genhacks-ap-journey/ npm run build -- --mode pages
```

GitHub Pages must be configured to use GitHub Actions as its publishing source.

The static deployment does not host the optional League room server or Ollama service.

## Testing and Quality Assurance

The project includes automated checks for localization, guardian configuration, gameplay systems, character assets, save compatibility, and production builds.

```bash
npm run check:i18n
node scripts/verify-language-regressions.mjs
node scripts/test-guardians.mjs
npm run test:league
npm run build
```

Additional avatar and park-animation regression checks include:

```bash
node scripts/test-avatar-v7.mjs
node scripts/test-park-cast.mjs
```

For local guardian browser verification, start the application on port 5175:

```bash
npm run dev -- --host 127.0.0.1 --port 5175
```

In a separate terminal:

```bash
node scripts/final-guardian-verification.mjs
```

With Ollama running, live guardian responses can also be recorded for mathematical review:

```bash
node scripts/test-guardians.mjs --live
```

See [Evaluation Documentation](docs/EVAL.md) for verified results and remaining testing requirements.

Additional versioned validation scripts are available in the `scripts/` directory.

## Artwork and Asset Development

Visual storytelling is a central part of AP Journey.

The project includes character illustrations, school identities, environments, interface elements, clothing variations, hairstyles, and animation assets developed specifically for the game.

Artwork was produced and refined through an iterative, AI-assisted creative workflow guided by the project's visual direction.

Asset manifests, source-art documentation, and integration notes are maintained within the project.

Avatar V7 extends the existing character asset system with additional registered appearance combinations. Hair dye and outfit combinations are supported where matching, verified artwork is available.

Unsupported combinations are not intended to silently substitute a different character appearance.

Music and sound effects include CC0 material documented in [Audio Sources and Licenses](docs/audio/SOURCE_AND_LICENSES.md).

External educational resources are linked to their original publishers rather than redistributed.

## Current Limitations

AP Journey is a playable hackathon prototype and remains under active development.

- The hosted version does not include local AI inference or the optional online League room server.
- The small local AI model may produce inaccurate mathematical or language responses.
- Browser saves remain local unless exported by the player.
- Some character appearance combinations require additional artwork.
- Some animations and visual interactions require further refinement.
- The Backpack feature is currently disabled.
- The media-rich application has a larger production bundle than a typical text-based educational website.
- Automated localization checks do not replace complete human translation review.

## Future Development

Future development may include:

- Expanded character customization and animation coverage.
- Additional interactive campus activities.
- More original AP Calculus AB learning experiences.
- Improved mathematical tutoring and feedback.
- More extensive learning progression and review tools.
- Expanded social interactions and story branches.
- Further accessibility, localization, and performance improvements.
- Exploration of additional academic subjects.

The long-term vision is to develop AP Journey into a broader educational game experience where students can explore knowledge, creativity, relationships, and personal growth within an interconnected virtual world.

## Credits and Acknowledgements

**Creator and Project Lead:** Felicity Yan

Created for GenHacks.

Special acknowledgement goes to the open-source technologies, educational resources, and development tools that supported the realization of this project.

Artwork provenance and publication scope are summarized in [Artwork Provenance](docs/ARTWORK-PROVENANCE.md). Audio sources and credits are documented in [Audio Sources and Licenses](docs/audio/SOURCE_AND_LICENSES.md).

AP Journey is an independent educational project and is not affiliated with or endorsed by the College Board. Practice questions authored for the game are original and are not official AP examination questions.

The repository does not currently include a root license. Code and artwork should not be assumed to be available for unrestricted reuse.

---

**AP Journey — Making education an adventure worth experiencing.**