# Week 2 Report — KOYASH

## Project

**Project name:** KOYASH  
**Short description:** KOYASH is a web service for personalized skincare product selection.

**License:** [MIT License](../../LICENSE)

## User stories

[User stories and MoSCoW priorities](user-stories.md)

## Prototype and interface artifacts

Primary external interface: graphical web interface.

Interactive prototype / MVP v0:

[KOYASH Interactive Prototype / MVP v0](https://koyash-bvqnujjsq-koyash-s-projects.vercel.app)

The deployed web application is used both as the selected interactive prototype and as MVP v0 because it is based on the exported Figma Make project and demonstrates the main KOYASH user flow.

Covered stable user story IDs:

- US-01
- US-02
- US-03
- US-04
- US-05
- US-09
- US-10

## MVP v0

[MVP v0 report](mvp-v0-report.md)

Deployment URL:

[KOYASH MVP v0 Deployment](https://koyash-bvqnujjsq-koyash-s-projects.vercel.app)

Local setup instructions:

[Root README](../../README.md)

Public video demonstration:

[KOYASH MVP v0 video demonstration](https://drive.google.com/file/d/1C0737CSndX4ehsRAqF_oqjVH1mkjWFWP/view?usp=sharing)

## Pull requests / merge requests

Minimal MR template:

[.gitlab/merge_request_templates/Default.md](../../.gitlab/merge_request_templates/Default.md)

Reviewed MR:

[Update Week 2 report artifacts](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/merge_requests/2)

## Link checking

Lychee configuration:

[lychee.toml](../../lychee.toml)

Latest successful protected-default-branch run:

Pending. This run is used to validate the updated Lychee configuration. The link to the successful pipeline will be added after the pipeline passes.

Excluded Lychee links:

- Figma prototype link — excluded because Figma links require dynamic browser access and may be incorrectly reported by automated link checkers. Manually verified in browser: yes.
- Google Drive MVP v0 video link — excluded because Google Drive access can be incorrectly reported by automated link checkers. Manually verified in browser: yes.
- Vercel MVP v0 deployment link — excluded because the GitLab runner timed out when checking it, while the deployment was manually verified in an incognito browser. Manually verified in browser: yes.
- shadcn/ui attribution link — excluded because the GitLab runner timed out while checking the attribution source. Manually verified in browser: yes.
- Unsplash attribution links — excluded because the GitLab runner timed out while checking the attribution source and license pages. Manually verified in browser: yes.

## Screenshots

### Protected default branch settings

![Protected default branch](images/protected-branch.png)

### Example reviewed MR

![Reviewed MR](images/reviewed-mr.png)

### Selected prototype

![Prototype](images/prototype.png)

### MVP v0

![MVP v0](images/mvp-v0.png)

## Coverage

The prototype covers:

- US-01: Complete skincare questionnaire
- US-02: Choose budget range
- US-03: Receive personalized skincare set
- US-04: See why each product was selected
- US-05: View recommendation result in a clear format
- US-09: Experience a warm and trustworthy interface
- US-10: Follow a clear step-by-step flow

MVP v0 is documented in:

[MVP v0 report](mvp-v0-report.md)

## Customer review

Customer meeting transcript:

[Customer meeting transcript](customer-meeting-transcript.md)

Customer meeting summary:

[Customer meeting summary](customer-meeting-summary.md)

## Week 2 analysis

[Week 2 analysis](analysis.md)

## LLM report

[LLM usage report](llm-report.md)
