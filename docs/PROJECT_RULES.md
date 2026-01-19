# PROJECT_RULES.md

## Purpose

This document defines **non-negotiable project rules** for any engineering or coding agent (including Antigravity) working on the **URNotCrazy** mobile app.

These rules exist to:

* Prevent architectural coupling with Signal
* Reduce app store, legal, and safety risk
* Keep the MVP tightly scoped and shippable
* Ensure frontend UX quality before backend complexity

Any deviation from these rules must be explicitly approved.

---

## 1. Repository & Project Isolation (Hard Rule)

### 1.1 Separate Repository

* URNotCrazy **MUST live in its own repository**
* Do NOT place URNotCrazy inside the Signal repo
* Do NOT share product-level code with Signal

Rationale:

* Different product intent and safety posture
* Independent release cycles
* App Store compliance isolation

---

### 1.2 Allowed Shared Infrastructure (Later Phase Only)

The following may be reused **only during backend integration**:

* Bun runtime
* ElysiaJS framework
* AI pipeline engine (infrastructure-level only)
* Auth, rate limiting, billing primitives
* PostgreSQL cluster (separate schema)

The following MUST NOT be shared:

* Prompt logic
* Output schemas
* Safety thresholds
* Language framing logic
* Signal-specific guards or assumptions

---

## 2. Development Order (Strict)

### Phase 1 — Frontend First (Mandatory)

Backend integration is **explicitly deferred**.

Required order:

1. React Native + Expo setup
2. Screen architecture
3. Mock data integration
4. Core UX flows
5. Copy and tone validation

No backend work should begin until:

* Verdict UI is finalized
* Evidence presentation is approved
* Paywall UX is agreed upon

---

### Phase 2 — Backend Integration (Later)

Only after Phase 1 completion:

* Backend endpoints may be stubbed
* Real API integration may begin
* Shared infrastructure may be reused

---

## 3. Frontend Technology Rules (Frozen for MVP)

The following stack is **locked**:

* React Native
* Expo
* TypeScript
* Expo Router (file-based routing)

Do NOT:

* Introduce alternative navigation systems
* Add native modules without approval
* Introduce web-specific UI paradigms

---

## 4. Mock-First Development Rule

### 4.1 Mandatory Mock Data

All frontend work MUST use static mock responses that mirror backend schemas.

Example:

* VerdictResult mock
* Timeline mock
* Locked vs unlocked verdict states

Rationale:

* UX correctness before logic correctness
* Faster iteration
* Reduced backend dependency

---

## 5. Product Intent Guardrails (Critical)

URNotCrazy is a **validation tool**, not an advice or therapy product.

The app MUST:

* Focus on observable behaviors
* Provide evidence-backed verdicts
* Validate user perception without escalation

The app MUST NOT:

* Give advice on leaving or confronting
* Diagnose abuse or mental health conditions
* Escalate to crisis or emergency flows
* Label people (e.g., “your partner is X”)

---

## 6. Language & Tone Rules

All copy and UI text must be:

* Calm
* Neutral
* Evidence-focused
* Non-judgmental

Avoid:

* Absolutes
* Moralizing language
* Emotional amplification
* Urgency framing

App-store-safe phrasing is mandatory.

---

## 7. Verdict Presentation Rules

Every verdict screen MUST include:

* Verdict label
* Criteria matched (X of Y)
* Evidence excerpts
* Explanation of reasoning
* Confidence band

Verdicts MUST be:

* Rule-driven
* Explainable
* Auditable

LLMs may explain verdicts but MUST NOT decide them.

---

## 8. Safety Refusal Logic

If user input suggests:

* Physical harm
* Threats
* Severe coercion

The system MUST:

* Refuse analysis
* Exit gracefully with neutral language

No alternative flows are allowed in MVP.

---

## 9. Monetization Rules

Monetization is modeled after dating apps:

* Feature gating, not emotional gating
* Verdict details may be paywalled
* No fear-based upsells

Allowed:

* Subscriptions
* One-time unlocks

Disallowed:

* Time-pressure language
* “Protect yourself now” framing

---

## 10. Data & Privacy Rules

* Store minimal metadata only
* Do NOT store raw conversations by default
* Support instant panic delete
* All deletions must be irreversible

Privacy-first defaults are mandatory.

---

## 11. Definition of “Done” for Frontend Phase

Frontend Phase is complete when:

* All core screens are implemented
* Mock verdicts are fully rendered
* Paywall flows are functional
* Timeline UI exists (mocked)
* Copy has been reviewed for safety

Backend work MUST NOT begin before this milestone.

---

## 12. Enforcement

If a coding agent:

* Adds out-of-scope features
* Integrates backend prematurely
* Reuses Signal product logic
* Violates tone or safety rules

The work should be considered **non-compliant** and rejected.

---

## Final Note

These rules are not suggestions.

They exist to ensure URNotCrazy ships as a:

* Trustworthy
* App-store-safe
* Focused MVP

Deviation introduces unnecessary risk and will slow delivery.
