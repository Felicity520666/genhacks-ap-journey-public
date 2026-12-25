# AP Journey evaluation record

Date: 2026-12-14. Scope: the complete local checkout on branch `main`.

## Verified results

| Check | Result |
| --- | --- |
| TypeScript and Vite production build | Passed. Vite reports a non-blocking large-chunk warning. |
| Localization gate | Passed for all 11 shipped locales and 149 registered UI keys per locale. |
| Language regression | Passed: 11 dictionaries, 440 narrative translations, 10 AP catalogues, and 216 literal translation calls. |
| Guardian prompt configuration | Passed: 5 guardians × 8 units × 11 locales = 440 prompt combinations. This checks configuration, not mathematical quality. |
| Real Ollama inference | Passed for all five guardians with `qwen2.5:1.5b`; every request returned a non-empty response and the final fixed sample matched its expected result on human review (5/5). |
| Guardian browser integration | Passed all five school mappings, eight unit options, local-model detection, a generated UI reply, zero recorded browser exceptions, and no horizontal overflow at 390×844. |
| League server | Passed all four Node integration tests. |
| Production HTTP smoke | Passed with HTTP 200 from the Vite server. |
| Secret scan | No common API-key, GitHub-token, AWS-key, or private-key patterns found in commit candidates. |

## Live guardian samples

The five-guardian live test uses fixed, original questions covering limits, the chain rule, absolute extrema, definite integrals, and differential equations. It logs the model tag, expected mathematical result, raw reply, and elapsed time. The test deliberately does not award an automatic correctness score: output from a small language model requires human mathematical review.

Repeated exploratory replies demonstrated the principal limitation honestly. The model completed most requested calculations, but one accumulation response initially described `r(t)=2t` imprecisely, one slope-field response began an unnecessary solution method, and two attempts at `∫₀² 3x² dx` returned `8/3` and `24` instead of `8`. Transport success is therefore not evidence of consistently correct tutoring. The final prompt includes the general power-integration rule and an explicit verification step, but generated mathematics still requires human review.

## Browser regression status

Current guardian, localization, practice, first-school-week, save/reload, RTL, and mobile checks passed. Several retained historical browser scripts target earlier labels, routes, or temporary visual-comparison fixtures. They fail on stale selectors such as old menu text or on absent `/tmp` “before” images. These are test-maintenance failures and are not counted as passing gameplay coverage.

Before calling the project fully release-ready, update or replace those historical harnesses and complete one recorded human playthrough covering creation, childhood, entrance, every school, campus, relationships, final exam, endings, save migration, and settings at desktop, 390×844, and 320px widths.

## Interpretation

The evidence establishes that the application builds, its registered localization contracts pass, local inference is genuinely connected without a paid API, and the current guardian experience works in a real browser. It does not establish measurable learning gains, universal mathematical correctness, or complete manual coverage of every narrative branch.
