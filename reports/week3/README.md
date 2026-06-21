# Week 3 Report - KOYASH

## Project

**Project name:** KOYASH

**Short description:** KOYASH is a web service for personalized skincare product selection.

**License:** [MIT License](../../LICENSE)

## Scope Summary

The Week 2 user stories were migrated into the issue-based Product Backlog draft. The historical Week 2 artifact remains unchanged:

- Historical user stories: [reports/week2/user-stories.md](../week2/user-stories.md)
- Current user-story index: [docs/user-stories.md](../../docs/user-stories.md)
- Product Backlog plan: [docs/backlog/product-backlog-plan.md](../../docs/backlog/product-backlog-plan.md)

The MVP v1 scope is based on the approved Week 2 customer direction: questionnaire, budget range, personalized recommendation result, explanation text, warm interface, and a clear step-by-step flow.

## Customer Feedback Addressed

- The product keeps the warm, caring, non-marketplace visual direction.
- Recommendation cards include explanation text instead of marketplace-style selling copy.
- The questionnaire now includes a budget range step.
- The result page includes a visible budget label.
- Registration remains outside MVP v1 and is planned for a later roadmap step.

## Backlog and Sprint Links

- Product Backlog board/view: see screenshot evidence below.
- Current Sprint Backlog board/view: see screenshot evidence below.
- Current Sprint milestone: see screenshot evidence below.
- MVP v1 grouped or filtered view: see screenshot evidence below.

## Story Points

- Total Product Backlog size: 66 Story Points.
- Total current Sprint size: 37 Story Points.

## MVP v1 Scope

Selected MVP v1 user stories:

- [`US-01`](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/1): Complete skincare questionnaire
- [`US-02`](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/2): Choose budget range
- [`US-03`](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/3): Receive personalized skincare set
- [`US-04`](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/4): See why each product was selected
- [`US-05`](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/5): View recommendation result in a clear format
- [`US-09`](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/9): Experience a warm and trustworthy interface
- [`US-10`](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/10): Follow a clear step-by-step flow

Supporting MVP v1 PBIs:

- [`PBI-013`](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/13): Add budget range UI and result label
- [`PBI-014`](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/14): Improve recommendation explanation mapping
- [`PBI-015`](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/15): Verify responsive MVP v1 flow
- [`PBI-016`](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/16): Prepare Assignment 3 repository artifacts

## PBI Structure

PBIs use User Story, Other PBI, Course Task, or Bug Report types. User stories preserve stable `US-xx` IDs. Supporting PBIs use `PBI-xxx` IDs and GitLab issue numbers for traceability. Work Status values must be synchronized with the issue tracker. MVP version is tracked with an `mvp-v1`, `mvp-v2`, or `mvp-v3` label or equivalent custom field.

## Roadmap

The roadmap keeps MVP v1 focused on the main recommendation flow, MVP v2 on richer filters and labels, and MVP v3 on returning-user functionality.

- Roadmap: [docs/roadmap.md](../../docs/roadmap.md)

## Verification Evidence

- MVP v1 implementation and evidence MRs: [!2](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/2), [!3](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/3), [!4](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/4), [!5](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/5), [!6](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/6), [!7](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/7), [!8](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/8), [!9](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/9), [!10](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/10)
- Acceptance-criteria verification evidence: [responsive-verification.md](responsive-verification.md)
- Recommendation explanation mapping evidence: [docs/recommendation-explanation-mapping.md](../../docs/recommendation-explanation-mapping.md)
- Ingredient exclusion planning evidence: [docs/ingredient-exclusion-plan.md](../../docs/ingredient-exclusion-plan.md)
- Warm interface design review evidence: [design-review-notes.md](design-review-notes.md)
- Delivered MVP v1 deployment or runnable artifact: [KOYASH live deployment](https://koyash.vercel.app)
- Root run instructions: [README.md](../../README.md)
- Public video demonstration under two minutes: [KOYASH MVP v1 video demonstration](https://drive.google.com/file/d/1Z_6GlQcP6RJt8hbHA8sQEvs8jqR54Ea6/view?usp=sharing)

## Product Status

The local product now includes the core flow from landing page to questionnaire, loading state, and recommendation result. The questionnaire includes budget range selection, and the result page displays the selected budget as part of the recommendation context. GitLab issue migration, release creation, reviewed issue-linked MRs, board screenshots, video demonstration, and customer review evidence are completed.

## Next Steps

- Keep GitLab issue links, statuses, and Sprint assignment synchronized.
- Keep the Sprint milestone assigned to MVP v1 PBIs.
- Update final issue statuses after submission review if needed.
- Keep customer-requested changes in future Product Backlog scope.

## Contribution Traceability

| Team member | Issues | MRs | Reviews | Meaningful review comment |
|---|---|---|---|---|
| Alexandra Pokhvalova (Team Lead) | [#13](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/13), [#16](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/16) | [!2](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/2), [!3](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/3), [!4](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/4), [!5](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/5), [!6](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/6) | [!10](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/10) | Reviewed designer evidence for the warm and trustworthy MVP v1 interface. |
| To-Chi Nian Khong (Frontend) | [#15](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/15) | [!7](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/7) | [!6](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/6) | Reviewed release and deployment evidence for Assignment 3 traceability. |
| Andrey Gusev (Backend) | [#14](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/14) | [!8](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/8) | [!7](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/7) | Reviewed responsive MVP v1 verification evidence across key viewport sizes. |
| Grigorii Altukhov (Backend) | [#6](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/6) | [!9](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/9) | [!8](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/8) | Reviewed questionnaire-to-explanation mapping and future backend direction. |
| Kamil Dudikov (Designer) | [#9](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/9) | [!10](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/10) | [!9](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/9) | Reviewed ingredient exclusion planning as future recommendation-flow evidence. |

## Release and Workflow Evidence

- SemVer release mapped to MVP v1: [KOYASH MVP v1.0.0](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/releases/v1.0.0)
- Changelog: [CHANGELOG.md](../../CHANGELOG.md)
- Process Requirements: course-provided reference used from `Assignment3/Process_Requirements.md`
- Roadmap: [docs/roadmap.md](../../docs/roadmap.md)
- Definition of Done: [docs/definition-of-done.md](../../docs/definition-of-done.md)
- User Story issue template: [.gitlab/issue_templates/User Story.md](../../.gitlab/issue_templates/User%20Story.md)
- Other PBI issue template: [.gitlab/issue_templates/Other PBI.md](../../.gitlab/issue_templates/Other%20PBI.md)
- Course Task issue template: [.gitlab/issue_templates/Course Task.md](../../.gitlab/issue_templates/Course%20Task.md)
- Bug Report issue template: [.gitlab/issue_templates/Bug Report.md](../../.gitlab/issue_templates/Bug%20Report.md)
- Extended MR template: [.gitlab/merge_request_templates/Default.md](../../.gitlab/merge_request_templates/Default.md)
- Reviewed issue-linked MRs: [!2](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/2), [!3](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/3), [!4](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/4), [!5](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/5), [!6](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/6), [!7](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/7), [!8](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/8), [!9](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/9), [!10](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/10)

## Screenshots

Screenshot evidence is stored in `reports/week3/images/`.

- Product Backlog view:
  ![Product Backlog board](images/product-backlog-board.png)
- Sprint Backlog view:
  ![Sprint Backlog board](images/sprint-backlog-board.png)
- Sprint milestone:
  ![Sprint 1 milestone](images/sprint-1-milestone.png)
- MVP version field, grouped view, or filtered view:
  ![MVP v1 filtered view](images/mvp-v1-filtered-view.png)
- SemVer release: [KOYASH MVP v1.0.0](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/releases/v1.0.0)
  ![Release v1.0.0](images/release-v1.0.0.png)
- Delivered MVP v1: [KOYASH live deployment](https://koyash.vercel.app)
- Example reviewed issue-linked MR: [!7](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/7)
- Responsive MVP v1 verification: [responsive-verification.md](responsive-verification.md)
- Ingredient exclusion plan: [docs/ingredient-exclusion-plan.md](../../docs/ingredient-exclusion-plan.md)
- Warm interface design review: [design-review-notes.md](design-review-notes.md)

## Customer Review

- Customer review transcript: [customer-review-transcript.md](customer-review-transcript.md)
- Customer review notes: [customer-review-notes.md](customer-review-notes.md)
- Customer review summary: [customer-review-summary.md](customer-review-summary.md)

## Reflection and Reports

- Week 3 reflection: [reflection.md](reflection.md)
- Sprint retrospective: [retrospective.md](retrospective.md)
- LLM report: [reports/week3/llm-report.md](llm-report.md)
