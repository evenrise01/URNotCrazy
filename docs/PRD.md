# Product Requirements Document (PRD)

## Product Name (Working)

**URNotCrazy** – Toxic Relationship Validation App

---

## 1. Objective

Build an MVP of a **Toxic Relationship Validation App** that helps users determine whether their relationship experiences match **recognized toxic interaction patterns**, using **rule-based and evidence-backed analysis**.

The product exists to:

* Validate user experiences (“you’re not imagining this”)
* Identify *specific* toxic patterns using observable criteria
* Surface clear, evidence-based verdicts
* Reduce self-doubt caused by manipulation or distortion

The MVP must be:

* Deterministic (rule + evidence based)
* Calm, validating, and non-escalatory
* Mobile-first
* Privacy-first
* App-store safe

This product is **not** therapy, diagnosis, or crisis support.

---

## 2. Target User

* Age: 18–45
* Contexts:

  * Confusing or distressing relationships
  * Repeated emotional invalidation
  * Suspected manipulation or dishonesty
  * Long-term self-doubt about “what’s real”

### User Mindset

* “I feel something is wrong, but I can’t prove it.”
* “I keep second-guessing my memory or reactions.”
* “I want clarity, not advice.”

---

## 3. Non-Goals (Hard Constraints)

The system MUST NOT:

* Provide therapy, counseling, or mental health advice
* Diagnose abuse, personality disorders, or mental illness
* Escalate to emergency or crisis flows
* Encourage confrontation, ultimatums, or leaving
* Label a person (e.g., “your partner is a narcissist”)
* Handle high-risk abuse or violence scenarios

If high-risk patterns are detected, the system must **refuse analysis** and exit gracefully.

---

## 4. Core MVP Features

### 4.1 Deterministic Toxic Pattern Analysis

**Input**:

* Pasted text messages or conversations
* User-written descriptions
* Uploaded chat screenshots

**Output (Structured Verdict)**:

* Verdict label (e.g., “Gaslighting Pattern Detected”)
* Criteria matched (e.g., 4 of 5)
* Evidence excerpts from input
* Explanation of why this pattern applies
* Confidence band (Low / Medium / High)

Verdicts are **rule-driven first**, LLM-assisted second.

---

### 4.2 Supported Toxic Patterns (MVP)

The MVP supports **non-diagnostic, non-high-risk patterns only**:

* Gaslighting
* Emotional manipulation
* Love bombing
* Breadcrumbing
* Stonewalling
* Silent treatment
* Consistent blame shifting
* Reality distortion through denial

Explicitly excluded:

* Physical abuse
* Coercive control
* Threats
* Financial abuse
* Clinical or diagnostic claims

---

### 4.3 Evidence Mapping System

Each verdict must include:

* **Observed behavior**
* **Matched rule**
* **User-provided evidence**

Example:

> Rule: Repeated denial of prior statements
> Evidence: “I never said that” after documented messages

This is mandatory for all verdicts.

---

### 4.4 Long-Term Pattern Memory

* Track analysis metadata across months
* Store pattern frequency and escalation trends
* Detect repetition (“this is not a one-off”)

Stored data:

* Pattern type
* Match strength
* Date

Do NOT store raw conversations by default.

---

### 4.5 Verdict Unlock System (Monetization-Aware)

* Free users receive limited scans
* Verdict details are paywalled
* Users may unlock:

  * Individual verdicts
  * Full pattern breakdown
  * Long-term trend views

Modeled after Tinder/Bumble feature gating.

---

### 4.6 Minimal Guided Interaction

No chat-based emotional conversation.

Allowed:

* Clarifying factual questions (max 2 per session)
* Requests for explanation of verdict logic

Disallowed:

* Emotional reassurance loops
* Role-play
* “What should I do?” questions

---

## 5. User Flow (MVP)

### First-Time User

1. Anonymous onboarding
2. Clear disclaimer screen
3. Upload text or screenshot
4. Initial scan
5. Locked verdict preview
6. Paywall to unlock details

### Returning User

* Faster scans
* Timeline-based insights
* Pattern recurrence detection

---

## 6. Monetization

* Subscription:

  * Unlimited scans
  * Full verdict access
  * Timeline & trends

* One-time purchases:

  * “Full Relationship Audit”
  * Historical pattern report

* Free tier:

  * Limited scans
  * No memory
  * No verdict details

Payments via Stripe.

---

## 7. Trust, Safety & Guardrails (Critical)

All outputs must:

* Be evidence-referenced
* Avoid emotional escalation
* Avoid absolute language
* Focus on behaviors, not people

### Mandatory Refusal Logic

If input suggests:

* Physical harm
* Threats
* Severe coercion

The system must:

* Decline analysis
* Provide a neutral exit message

---

## 8. Technical Architecture

⚠️ **TECH STACK FREEZE (MVP)**

### 8.1 Frontend (Mobile)

* React Native
* Expo
* TypeScript

---

### 8.2 Backend

* Runtime: Bun
* Framework: ElysiaJS

Responsibilities:

* AI orchestration
* Rule evaluation
* Safety enforcement
* Billing enforcement

---

### 8.3 AI & Rule Engine

Hybrid pipeline:

1. Rule-based pattern detection
2. Evidence extraction
3. LLM explanation synthesis
4. Safety & language filter

LLMs:

* Primary: OpenAI GPT-4.x
* Secondary: Claude 3.5 Sonnet

LLMs must NOT decide verdicts.

---

### 8.4 Vision & Screenshot Analysis

* Primary: Gemini Pro Vision
* Purpose:

  * Understand chat structure
  * Attribute messages correctly
  * Extract contextual meaning

---

### 8.5 Database

* PostgreSQL

Store:

* Anonymous user ID
* Verdict metadata
* Pattern history

Encrypted at rest.

---

## 9. API Endpoints (Required)

* POST /analyze/text
* POST /analyze/screenshot
* GET /verdicts/history
* POST /verdicts/unlock
* DELETE /panic-delete

All endpoints must be:

* Rate limited
* Auth-aware

---

## 10. Data Schemas (Simplified)

### VerdictResult

* verdict_type: string
* criteria_matched: number
* criteria_total: number
* confidence_band: low | medium | high
* evidence: string[]
* explanation: string

---

## 11. Performance Requirements

* Text analysis p95 < 2s
* Screenshot analysis p95 < 5s
* Cost per analysis target: <$0.04

---

## 12. MVP Success Metrics

* Verdict unlock rate
* Subscription conversion
* Repeat usage over 30 days
* User-reported validation clarity

---

## 13. Build Constraints for Coding AI Agent

* Follow this PRD strictly
* Do not infer therapy use-cases
* Enforce guardrails in code
* Do not reuse Signal product logic
* Optimize for clarity and restraint

---

## 14. Definition of MVP Complete

The MVP is complete when:

* Users can upload text or screenshots
* Receive deterministic verdicts
* View evidence-backed explanations
* Track patterns over time
* Pay to unlock insights
* Delete all data instantly

No additional features are required for MVP acceptance.
