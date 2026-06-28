# Public Sanitized Demo Video Script

This script is for the public Assignment 4 product demo video. The final recording must be shorter than two minutes and must not include private customer data, private repository pages, credentials, or Moodle-only links.

## Recording Setup

- Product link: <https://koyash.vercel.app>
- Browser: Chrome or Chromium-based browser
- Data: sanitized demo answers only
- Target duration: 90-110 seconds
- Output: public video link to be added to `reports/week4/README.md` and the Assignment 4 SemVer release

## Demo Flow

| Time | Screen action | Narration |
|---:|---|---|
| 0:00-0:10 | Open the KOYASH landing page. | "KOYASH is a guided skincare recommendation service. In Sprint 2 we imported the customer-approved visual direction and moved from prototype screens to a more product-backed flow." |
| 0:10-0:25 | Start the questionnaire. | "The user begins with a warm chat-style questionnaire instead of a plain form. The flow is designed to feel like an independent skincare assistant rather than a marketplace." |
| 0:25-0:55 | Answer the questionnaire with demo data. | "The questionnaire collects skin type, concerns, budget, age range, experience level, values, restrictions, and texture preference. These answers are used by the deterministic recommendation engine." |
| 0:55-1:20 | Show the loading state and recommendation page. | "The result page now uses the KOYASH product catalogue and displays real product cards with price context, product links, selected budget, and explanations." |
| 1:20-1:40 | Scroll through explanations, warnings, and usage guidance. | "Each recommendation includes why the product was selected, warning notes when relevant, and simple usage guidance. This supports transparency and avoids medical claims." |
| 1:40-1:55 | Show safety notes and consultation link. | "If the user needs professional support, the product includes a clear consultation escalation path. The recommendation remains supportive and safety-oriented." |
| 1:55-2:00 | End on the result page or landing page. | "This is the Assignment 4 MVP2 increment: customer-approved design, catalogue-backed recommendations, quality gates, CI, and planned UAT evidence." |

## Demo Answer Set

Use this sanitized answer path unless the deployed UI changes:

- Skin type: combination or normal
- Main concerns: acne / redness / dehydration
- Budget: middle or premium
- Age range: 18-24 or 25-34
- Experience: beginner or basic
- Values: evidence-based / gentle routine
- Restrictions: avoid harsh actives or fragrance if available
- Texture: lightweight

## Before Publishing

- Confirm the recording is under two minutes.
- Confirm no private customer names, emails, meeting links, tokens, or Moodle links are visible.
- Confirm the public video link is viewable without edit permissions.
- Add the public video link to `reports/week4/README.md`.
- Add the public video link to the Assignment 4 SemVer release.
