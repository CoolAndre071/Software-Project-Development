# Week 4 Report - KOYASH

## Project

**Project name:** KOYASH

**Short description:** KOYASH is a web service for personalized skincare product selection based on a guided questionnaire and real product catalogue.

**License:** [MIT License](../../LICENSE)

## Sprint 2 Overview

- **Sprint milestone:** TBD - add GitLab Sprint 2 milestone link
- **Sprint goal:** Deliver a more polished customer-approved KOYASH MVP2 increment and establish Assignment 4 quality, testing, CI, and UAT evidence.
- **Sprint dates:** TBD - use Sprint 2 milestone dates
- **Sprint size:** 24 Story Points
- **Team note:** The designer left the team before Assignment 4. Design-related responsibilities were redistributed between the team lead and frontend developer.

## Backlog and Workflow Links

- Product Backlog board/view: TBD
- Sprint Backlog board/table: TBD
- Assignment 4 Sprint milestone: TBD
- Latest protected-default-branch CI run: TBD
- CI pipeline: TBD
- Branch protection / rules evidence: TBD

## Delivered Product Changes

- Imported the customer-approved MVP2 visual direction.
- Replaced the previous questionnaire with a warmer chat-style flow.
- Added age, care experience, values, restrictions, and texture preference inputs.
- Added a product catalogue generated from the customer-provided KOYASH dataset.
- Added deterministic recommendation logic without LLM usage.
- Updated the result page to show real product cards with prices, links, reasons, warnings, and usage guidance.
- Added an LLM-ready placeholder for future personalized `Почему подойдёт именно вам` explanations.
- Added safety notes and a consultation escalation link.
- Added quality requirements, automated recommendation tests, dataset QA, and GitLab CI quality gates.

## Product Access

- Deployed product: [KOYASH live deployment](https://koyash.vercel.app)
- Local run instructions: [README.md](../../README.md)
- SemVer release mapped to Assignment 4 increment: TBD
- Release checklist and notes draft: [release-checklist.md](release-checklist.md)
- Public sanitized demo video under two minutes: TBD
- Public demo script: [demo-script.md](demo-script.md)

## Customer Feedback Response

| Feedback point | Resulting PBI or issue | Status | Response |
|---|---|---|---|
| MVP v1 was useful as a prototype, but the landing page, questionnaire, and visual direction needed redesign. | [#17](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/17) | Implemented on `main`; release evidence pending | Imported the approved MVP2 visual direction and chat-style questionnaire. |
| The product needed to become more working and product-backed, not only a prototype. | [#18](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/18) | Implemented on `main`; release evidence pending | Added real product catalogue data and deterministic product recommendation logic. |
| The Assignment 4 increment needed stronger quality evidence and automation. | [#19](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/19) | Implemented on `main`; CI evidence pending | Added quality requirements, automated tests, dataset QA, and CI jobs. |
| Week 4 evidence needs UAT scenarios, customer review notes, and report links. | [#20](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/20) | In progress | Added UAT scenarios and Week 4 report templates. |
| Customer noted that future work should continue improving design details and questionnaire implementation. | TBD future PBI | Not selected for this Sprint | Deferred to later MVP2 refinement after current quality gates and UAT evidence are established. |

## Not Addressed in This Sprint

- Full user account/history functionality remains deferred because Assignment 4 prioritized customer-approved MVP2 flow, dataset-backed recommendations, and quality automation.
- LLM-based ingredient analysis and LLM-based product selection remain deferred because the MVP rule keeps recommendations deterministic and product-catalogue-backed. Only the explanation-text integration point is prepared.
- Full backend/database deployment remains a follow-up risk unless the team selects it for a later Sprint.

## Quality Model

KOYASH uses ISO/IEC 25010 quality semantics for Assignment 4.

- Quality requirements: [docs/quality-requirements.md](../../docs/quality-requirements.md)
- Quality requirement tests: [docs/quality-requirement-tests.md](../../docs/quality-requirement-tests.md)
- Testing strategy: [docs/testing.md](../../docs/testing.md)
- Definition of Done: [docs/definition-of-done.md](../../docs/definition-of-done.md)
- Roadmap: [docs/roadmap.md](../../docs/roadmap.md)

Selected sub-characteristics:

- Functional correctness for dataset-backed recommendation behavior.
- User error protection for safety and restriction filtering.
- Maturity for build, CI, and catalogue integrity checks.

## Testing Status

| Area | Evidence | Status |
|---|---|---|
| Product catalogue integrity | `npm run qa:dataset`, [scripts/check-product-data.mjs](../../scripts/check-product-data.mjs) | Passed locally; CI evidence TBD |
| Recommendation engine tests | `npm run test`, [tests/recommendationEngine.test.ts](../../tests/recommendationEngine.test.ts) | Passed locally; CI evidence TBD |
| Production build | `npm run build` | Passed locally; CI evidence TBD |
| Full local quality gate | `npm run ci` | Passed locally; CI evidence TBD |
| Link checking | GitLab `lychee` job | CI evidence TBD |

Critical module coverage status:

- `src/app/lib/recommendationEngine.ts`: covered by automated recommendation tests.
- `src/app/data/koyashProducts.ts`: covered by dataset integrity QA.
- `src/app/components/ResultsPage.tsx`: covered by build and UAT scenarios; line coverage tooling is not yet configured.

## Automated Quality Requirement Tests

- QRT-001 Recommendation Engine Unit Test: [tests/recommendationEngine.test.ts](../../tests/recommendationEngine.test.ts)
- QRT-002 Safety and Restriction Filtering Test: [tests/recommendationEngine.test.ts](../../tests/recommendationEngine.test.ts)
- QRT-003 Dataset Integrity and Build Gate: [scripts/check-product-data.mjs](../../scripts/check-product-data.mjs), `npm run build`

These tests and CI checks are maintained gates and must continue to govern later product work through the updated [Definition of Done](../../docs/definition-of-done.md).

## User Acceptance Testing

- UAT scenarios: [docs/user-acceptance-tests.md](../../docs/user-acceptance-tests.md)
- Public sanitized UAT results summary: pending customer execution
- Private UAT recording link: submit through Moodle only
- Moodle-only UAT timecodes: TBD after recorded session

Planned Week 4 scenarios:

| Scenario | Status | Result |
|---|---|---|
| UAT-001 Complete the Questionnaire and Receive a Skincare Bag | Planned | TBD |
| UAT-002 Verify Budget and Restrictions Influence Recommendations | Planned | TBD |
| UAT-003 Understand Why Each Product Was Recommended | Planned | TBD |

## Sprint Review and Customer Evidence

- Customer review transcript: TBD - publish only if permission is granted
- Customer review notes: [customer-review-notes.md](customer-review-notes.md)
- Customer review summary: [customer-review-summary.md](customer-review-summary.md)
- Recording permission: ask before recording starts
- Public transcript permission: ask before publication
- Private Moodle recording/transcript link: Moodle only

## Screenshots

Place final screenshots in `reports/week4/images/` and embed or link them here before submission:

- Sprint milestone: TBD
- Latest protected-default-branch CI run: TBD
- Branch protection / rules evidence: TBD
- Coverage or test report: TBD
- Additional QA check result: TBD
- SemVer release: TBD
- Public sanitized demo video: TBD
- Example reviewed issue-linked MR: TBD
- Product Backlog / Sprint Backlog evidence: TBD

## Contribution Traceability

| Team member | Issues | MRs | Reviews | Testing / quality / documentation evidence |
|---|---|---|---|---|
| Alexandra Pokhvalova | #17, #18, #19, #20 | MVP2 implementation MR, Week 4 evidence MR TBD | TBD | Product flow, recommendation logic coordination, Week 4 report |
| To-Chi Nian Khong | TBD | TBD | TBD | Frontend review / responsive verification TBD |
| Andrey Gusev | TBD | TBD | MVP2 implementation MR review | Backend / recommendation-engine review TBD |
| Grigorii Altukhov | TBD | TBD | TBD | CI / QA review TBD |

## Current Product Status

KOYASH now has a customer-approved visual direction, chat-style questionnaire, product-catalogue-backed recommendation result, safety notes, consultation link, quality requirements, automated tests, dataset QA, and CI configuration. The increment still needs final GitLab CI evidence, UAT execution with the customer, Sprint Review evidence, release creation, and a public demo video.

## Next Steps

- Merge the MVP2 implementation MR after review and green CI.
- Execute at least three UAT scenarios with the customer in a recorded session.
- Update UAT results, customer review notes/summary, and feedback response status.
- Create the Assignment 4 SemVer release and record the public demo video using [demo-script.md](demo-script.md).
- Add final screenshots and CI/release links.
- Prepare Moodle PDF and presentation materials.

## Reflection and Reports

- Week 4 reflection: [reflection.md](reflection.md)
- Sprint retrospective: [retrospective.md](retrospective.md)
- LLM report: [llm-report.md](llm-report.md)
- Changelog: [CHANGELOG.md](../../CHANGELOG.md)
