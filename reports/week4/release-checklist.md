# Assignment 4 Release Checklist

This checklist prepares the KOYASH Assignment 4 SemVer release. The release must be created after the Sprint 2 increment is merged into the protected default branch.

## Suggested Release

- **Tag:** `v1.1.0`
- **Release title:** `KOYASH MVP2 v1.1.0`
- **Milestone:** `Sprint 2`
- **Target:** protected default branch commit after all selected Sprint 2 MRs are merged
- **Release type:** minor version, because the increment changes the user-facing product flow and recommendation behavior after `v1.0.0`

## Before Creating the Release

- MVP2 implementation MR is merged into `main`.
- Merge any remaining Week 4 UAT/report evidence MR into `main`.
- Merge any final release/demo evidence MR into `main`.
- Ensure the latest protected-default-branch CI pipeline passes.
- Update `CHANGELOG.md` by moving current `[Unreleased]` entries into a dated `v1.1.0` section.
- Record and publish the sanitized public demo video.
- Confirm the deployed product points to the latest Sprint 2 increment.
- Keep private UAT/customer review recordings out of the public repository and release notes.

## Release Notes Template

```md
# KOYASH MVP2 v1.1.0

Assignment 4 / Sprint 2 release for KOYASH.

## Included

- Customer-approved MVP2 visual direction.
- Chat-style skincare questionnaire flow.
- Product-catalogue-backed recommendation result.
- Budget, restriction, preference, and texture-aware recommendation logic.
- Product cards with prices, links, reasons, warnings, and usage guidance.
- Safety notes and consultation escalation path.
- Assignment 4 quality requirements, automated tests, dataset QA, and CI gates.
- Week 4 UAT scenarios and report evidence structure.

## Quality Evidence

- `npm run qa:dataset`
- `npm run test`
- `npm run build`
- `npm run ci`
- GitLab CI pipeline: add latest protected-default-branch pipeline link

## Traceability

- Sprint 2 milestone: GitLab `Sprint 2`
- Issues: #17, #18, #19, #20, story/LLM follow-up PBI
- Week 4 report: `reports/week4/README.md`
- UAT scenarios: `docs/user-acceptance-tests.md`
- Public demo video: pending public link

## Release Assets

- Live deployment: https://koyash.vercel.app
- Public sanitized demo video: pending public link
```

## After Creating the Release

- Add the release link to `reports/week4/README.md`.
- Add the release screenshot to `reports/week4/images/`.
- Add the protected-default-branch CI screenshot to `reports/week4/images/`.
- Update the Moodle PDF with the release link, commit hash permalink, private UAT recording link, and private presentation recording link.
