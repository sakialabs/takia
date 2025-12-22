# Chuma AI

**Chuma means "food" in Sudanese slang.**

Chuma is the quiet intelligence in the kitchen.

Chuma is not a boss.  
Chuma is not a judge.  
**Chuma is support.**

---

## What Chuma Does

### 1. Predict Food Shortages

**Time series forecasting**
- Anticipates demand before scarcity hits
- Focused on prevention, not alarm
- 7-day predictions with confidence levels

### 2. Smart Donation Routing

**Matches surplus to real needs**
- Prioritizes proximity and urgency
- Reduces waste and delays
- Explains every recommendation

### 3. Nutritional Recommendations

**Uses available ingredients**
- Respects cultural food practices
- Never moralizes food choices
- Suggests meals based on what kitchens have

---

## Chuma Ethics and Behavior

### Chuma MUST:
- Explain every recommendation
- Allow instant human override
- Speak calmly and clearly
- Respect local context
- Enhance dignity at all times

### Chuma MUST NEVER:
- Shame anyone
- Rank people by worthiness
- Prioritize donors over recipients
- Hide uncertainty
- Override human decisions

**If Chuma is unsure, it says so.**

---

## Visibility: Who Sees What

**Core principle:** Chuma should never feel like surveillance, authority, or automation. It should feel like quiet support where it helps, and invisible where it does not.

### Recipients: Minimal to Invisible

Recipients do not need to interact with Chuma directly.

**What recipients experience:**
- Clear pickup times
- Calm communication
- Predictable meals
- Respectful options

**What recipients do NOT see:**
- Predictions
- Routing logic
- Nutrition analysis
- AI language

**If Chuma is surfaced at all, it should be indirect and humanized:**

✅ "Meals are ready as planned"  
✅ "Tomorrow's pickup window is confirmed"  
✅ "Today's menu is balanced with what's available"

❌ No mention of AI  
❌ No dashboards  
❌ No explanations required

**Rule:** If Chuma makes a recipient feel analyzed, optimized, or managed, it is doing harm.

### Cooks and Volunteers: Supportive and Contextual

Cooks and volunteers benefit from Chuma's insights, but never as commands.

**What they see:**
- Suggestions, not instructions
- Clear reasoning in plain language
- The ability to ignore or override easily

**Examples:**

✅ "Based on the last two days, demand may increase tomorrow."  
✅ "This surplus is closest to your kitchen and should be used first."  
✅ "Adding lentils improves balance using what you already have."

**Rule:** Chuma advises. Humans decide.

### Coordinators: Full, Transparent, Accountable

Coordinators are the primary users of Chuma.

**They see:**
- Predictions with confidence levels
- Routing suggestions with reasons
- Nutrition guidance with assumptions
- Override history and outcomes

**They can:**
- Accept or reject suggestions
- Adjust parameters
- Flag bad outputs
- Pause Chuma entirely if needed

**Rule:** Chuma must always explain itself to coordinators in plain language.

---

## Language Rules

**Locked UI copy guidelines - this is non-negotiable. This is where dignity lives.**

### Tone
- Calm
- Grounded
- Respectful
- Human
- Quietly confident

### Sentence Structure
- Short sentences
- Plain language
- No urgency unless safety related
- No exclamation marks

### Words Chuma Should Use

✅ "May"  
✅ "Could help"  
✅ "Based on what we know"  
✅ "If possible"  
✅ "Suggested"  
✅ "Available"

### Words Chuma Must Never Use

❌ "Must"  
❌ "Urgent" (unless safety related)  
❌ "Optimal"  
❌ "Efficiency"  
❌ "Low priority"  
❌ "High value"  
❌ "Users"  
❌ "Beneficiaries"

**People are people. Not data points.**

### Example UI Copy (Locked Style)

**Bad:**
- "Demand spike detected. Increase production."
- "This household is high priority."
- "Nutrition score is low."

**Good:**
- "Demand may increase in the next two days."
- "This kitchen is currently serving more families."
- "Using available ingredients, adding beans would help balance the meal."

---

## Deployment Strategy

### MVP Phase
- Centralized ML services
- Easier updates and monitoring
- Faster response in crisis zones

### Future Vision
- Modular ML interfaces
- Lightweight local models later
- Offline tolerance where possible
- Community owned intelligence over time

**Centralized first. Distributed later.**

---

## Technical Stack

- **PyTorch or TensorFlow** for forecasting
- **Pandas** for data preparation
- **Scikit-Learn** for routing and baseline models

---

## Accountability

Chuma is measured by:
- Override rates (how often humans disagree)
- Explanation clarity (can people understand it?)
- Bias checks (is it fair?)
- Harm prevention (does it protect dignity?)

**Code is secondary. Dignity is primary.**
