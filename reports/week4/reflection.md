# Week 4 Reflection

## Learning Points

- The team learned how to turn customer feedback from Sprint Review into traceable MVP2 product changes.
- The team moved from static prototype recommendations to deterministic product-catalogue-backed recommendations.
- The team added quality requirements, automated quality requirement tests, dataset QA, and CI gates as maintained project assets.

## Validated Assumptions

- The approved warm “grandmother + AI” direction can coexist with a more product-backed recommendation result.
- Deterministic recommendation logic is suitable for the current MVP stage because the customer requested no LLM usage for MVP recommendations.
- Dataset integrity checks are valuable because recommendation quality depends directly on catalogue structure.

## Friction and Gaps

- The designer left the team before Assignment 4, so design-related work was redistributed.
- Full backend/database deployment remains a product risk.
- Line coverage tooling is not yet configured; current testing evidence focuses on recommendation logic, dataset QA, and build gates.
- UAT and Sprint Review evidence still require customer execution and recording permission.

## Planned Response

- Complete customer-executed UAT and update `docs/user-acceptance-tests.md`.
- Preserve quality gates in CI for later work.
- Create follow-up PBIs for any customer-requested MVP2 refinements after UAT.
- Consider backend/database work in a later Sprint if the team needs stronger persistence and deployment evidence.
