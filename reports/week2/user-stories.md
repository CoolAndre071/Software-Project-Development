# KOYASH User Stories

## Relevant user roles / personas

1. **Skincare beginner** — a user who does not understand skincare well and wants a simple recommendation.
2. **Budget-conscious user** — a user who wants skincare products within a comfortable price range.
3. **Sensitive-skin user** — a user who needs to avoid allergens, irritating ingredients, or unsuitable products.
4. **Ethical-preference user** — a user who prefers vegan or cruelty-free products.
5. **Customer / product owner** — the stakeholder who needs the service to follow the approved brandbook and product vision.

---

## US-01: Complete skincare questionnaire

**Requirement status:** Active  
**MoSCoW priority:** Must Have

As a skincare beginner,  
I want to answer a short skincare questionnaire,  
so that KOYASH can understand my skin type, concerns, budget, and preferences.

### Notes and constraints

The questionnaire should be simple, step-by-step, and not overloaded.

---

## US-02: Choose budget range

**Requirement status:** Active  
**MoSCoW priority:** Must Have

As a budget-conscious user,  
I want to choose my approximate budget range,  
so that the recommended skincare set fits what I am ready to spend.

### Notes and constraints

The customer mentioned that budget filtering is important. The first version should support basic budget ranges.

---

## US-03: Receive personalized skincare set

**Requirement status:** Active  
**MoSCoW priority:** Must Have

As a skincare beginner,  
I want to receive a personalized skincare set after completing the questionnaire,  
so that I can understand which products may fit my skin.

### Notes and constraints

The result should be a simple skincare set, not a marketplace-like product list.

---

## US-04: See why each product was selected

**Requirement status:** Active  
**MoSCoW priority:** Must Have

As a user,  
I want to see a short explanation for each recommended product,  
so that I understand why this product may be suitable for me.

### Notes and constraints

The explanation should be simple, friendly, and understandable. It should avoid strong medical promises.

---

## US-05: View recommendation result in a clear format

**Requirement status:** Active  
**MoSCoW priority:** Must Have

As a skincare beginner,  
I want to see my recommended skincare set in a clear and structured format,  
so that I can easily understand what products are included and how to use them.

### Notes and constraints

The result page should not look like a marketplace. Product cards should focus on category, short explanation, and useful labels, not on selling products.

---

## US-06: Avoid allergens or unwanted ingredients

**Requirement status:** Active  
**MoSCoW priority:** Should Have

As a sensitive-skin user,  
I want to exclude allergens or ingredients that I should avoid,  
so that the recommendations are safer and more relevant for me.

### Notes and constraints

This is important, but the exact list of allergens and exclusions still needs clarification.

---

## US-07: Choose vegan or cruelty-free preferences

**Requirement status:** Active  
**MoSCoW priority:** Should Have

As an ethical-preference user,  
I want to choose vegan or cruelty-free preferences,  
so that the recommended products match my values.

### Notes and constraints

The product dataset should contain vegan and cruelty-free labels for this to work correctly.

---

## US-08: View recommendation labels

**Requirement status:** Active  
**MoSCoW priority:** Should Have

As a user,  
I want to see clear labels on recommended products,  
so that I can quickly understand important information such as budget, skin type match, vegan label, cruelty-free label, or allergen warning.

### Notes and constraints

Labels should be visual but not overloaded. Product cards should not look like marketplace cards.

---

## US-09: Experience a warm and trustworthy interface

**Requirement status:** Active  
**MoSCoW priority:** Must Have

As a user,  
I want the website to feel warm, caring, and trustworthy,  
so that I feel supported instead of feeling like someone is trying to sell me products.

### Notes and constraints

The customer emphasized that design is a main priority. The interface should not look like Wildberries, a pharmacy, or a generic marketplace.

---

## US-10: Follow a clear step-by-step flow

**Requirement status:** Active  
**MoSCoW priority:** Must Have

As a user,  
I want to move through the service step by step,  
so that I always understand what to do next.

### Notes and constraints

The main flow should include landing page, questionnaire, loading/generation state, and result page.

---

## US-11: Create an account

**Requirement status:** Active  
**MoSCoW priority:** Could Have

As a returning user,  
I want to create an account,  
so that I can save my questionnaire answers and previous skincare recommendations.

### Notes and constraints

Registration is not required for the first version. It can be added later if the team has enough time.

---

## US-12: Edit answers and regenerate recommendation

**Requirement status:** Active  
**MoSCoW priority:** Could Have

As a user,  
I want to edit my questionnaire answers and regenerate the skincare set,  
so that I can adjust the result if my preferences change.

### Notes and constraints

This is useful, but it is not necessary for the first prototype and can be postponed.

---

## Initial proposed MVP v1 scope

Selected active Must Have stories:

- US-01: Complete skincare questionnaire
- US-02: Choose budget range
- US-03: Receive personalized skincare set
- US-04: See why each product was selected
- US-05: View recommendation result in a clear format
- US-09: Experience a warm and trustworthy interface
- US-10: Follow a clear step-by-step flow

This scope is intentionally small. It focuses on the main KOYASH experience: a warm interface, a simple questionnaire, budget input, and a recommendation result with explanations.
