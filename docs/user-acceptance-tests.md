# User Acceptance Tests

These user acceptance tests are maintained product assets for KOYASH. Week 4 execution results should be recorded after the customer executes the scenarios during a recorded UAT / Sprint Review session.

## Status Values

- `Active` - scenario is maintained and can be executed.
- `Passed` - customer executed the scenario successfully during the latest recorded session.
- `Needs changes` - customer executed the scenario but requested product changes.
- `Blocked` - scenario could not be executed.

## UAT-001 Complete the Questionnaire and Receive a Skincare Bag

- **Status:** Active
- **Related feedback / PBI:** Customer-approved MVP2 redesign, issue `#17`
- **Primary user:** New KOYASH user looking for skincare guidance
- **Precondition:** The KOYASH app is available through the deployed product link.
- **Scenario:** The customer opens the landing page, starts the questionnaire, answers all visible questions, and reaches the recommendation result page.
- **Acceptance criteria:**
  - The landing page makes it clear that KOYASH is an independent skincare expert.
  - The questionnaire feels like a guided conversation rather than a cold form.
  - The user can complete the flow without developer help.
  - The result page appears after completion.
- **Latest execution:** Not executed yet for Week 4.

| Date | Executor | Result | Evidence / notes |
|---|---|---|---|
| Pending | Customer | Pending | Record during Week 4 UAT / Sprint Review. |

## UAT-002 Verify Budget and Restrictions Influence Recommendations

- **Status:** Active
- **Related feedback / PBI:** Dataset-backed recommendation flow, issue `#18`
- **Primary user:** User with budget and ingredient / ethics preferences
- **Precondition:** The questionnaire includes budget and restriction questions.
- **Scenario:** The customer selects a budget segment and at least one restriction such as fragrance avoidance, allergen avoidance, acid avoidance, or vegan / cruelty-free preference.
- **Acceptance criteria:**
  - The result page shows the selected budget context.
  - Recommended product cards use real products from the catalogue.
  - Product cards include prices.
  - The recommendation set reflects selected restrictions or explains safety constraints.
- **Latest execution:** Not executed yet for Week 4.

| Date | Executor | Result | Evidence / notes |
|---|---|---|---|
| Pending | Customer | Pending | Record during Week 4 UAT / Sprint Review. |

## UAT-003 Understand Why Each Product Was Recommended

- **Status:** Active
- **Related feedback / PBI:** Dataset-backed recommendation flow and quality gates, issues `#18`, `#19`
- **Primary user:** User deciding whether to trust a skincare recommendation
- **Precondition:** The recommendation result page is visible.
- **Scenario:** The customer reviews product cards and explains whether the rationale, warnings, and usage guidance are understandable.
- **Acceptance criteria:**
  - Each product card includes a clear reason for selection.
  - Each product card includes usage guidance.
  - Safety notes and patch-test guidance are visible.
  - Product links are available where the dataset provides them.
  - The customer can identify what to do next without asking the team.
- **Latest execution:** Not executed yet for Week 4.

| Date | Executor | Result | Evidence / notes |
|---|---|---|---|
| Pending | Customer | Pending | Record during Week 4 UAT / Sprint Review. |

## UAT-004 Find Consultation Escalation Path

- **Status:** Active
- **Related feedback / PBI:** Product trust and safety framing, issue `#18`
- **Primary user:** User who wants a human expert when product advice is not enough
- **Precondition:** The recommendation result page is visible.
- **Scenario:** The customer looks for the next step after reviewing the skincare bag.
- **Acceptance criteria:**
  - The result page does not present KOYASH as a medical service.
  - The result page includes a visible consultation link.
  - The safety text recommends dermatologist consultation for medical concerns.
- **Latest execution:** Not executed yet for Week 4.

| Date | Executor | Result | Evidence / notes |
|---|---|---|---|
| Pending | Customer | Pending | Optional scenario if time allows after the required three UAT scenarios. |
