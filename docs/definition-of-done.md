# Definition of Done

An item may be marked `Done` only when all conditions below are satisfied.

## Product Completion

- Acceptance criteria are implemented and verified.
- The implemented behavior matches the linked PBI or user story.
- User-visible changes are reflected in the product interface or documented limitation.
- No known blocker remains for the selected MVP v1 scope.

## Review and Quality

- The work is delivered through an issue-linked branch and MR.
- The MR has at least one reviewer who is not the author.
- Review comments are addressed or explicitly resolved.
- `npm run qa:dataset` passes when product catalogue or recommendation logic changes.
- `npm run test` passes when product logic, quality requirements, or recommendation behavior changes.
- The app builds with `npm run build`.
- Required GitLab CI jobs pass before merge or a documented TA-approved exception exists.
- Relevant smoke checks are completed for the main KOYASH flow.

## Documentation and Traceability

- The linked issue contains current Work Status, MoSCoW priority, Story Points, and MVP version where applicable.
- Acceptance-criteria verification evidence is recorded in the MR or issue.
- `docs/user-stories.md` is updated when user-story status, issue links, Sprint assignment, or scope changes.
- `CHANGELOG.md` is updated for every user-visible change.
- `README.md` is updated when access, setup, deployment, or usage instructions change.
- `docs/quality-requirements.md`, `docs/quality-requirement-tests.md`, and `docs/testing.md` are updated when quality gates or critical product logic changes.

## Release Readiness

- No secrets, private customer data, or local environment files are committed.
- Public artifacts are sanitized.
- MVP v1 work is mapped to a SemVer release.
- The delivered increment remains accessible until grading is complete.
