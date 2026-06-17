# Customer Account Health Command Center
### FlowPilot CRM — Role-Based CSM/TAM Account Health Dashboard
---

## Purpose

A platform-agnostic account health dashboard built for Customer Success Managers (CSMs) and Technical Account Managers (TAMs). The tool helps teams identify account risk, understand why health is changing, prioritize outreach, and act before churn, escalation, or missed renewal happens.

Built as a static front-end app using plain HTML, CSS, and JavaScript — no frameworks, no backend, no external dependencies.

## Portfolio Context

## Portfolio Context

This project was built as a Customer Success and Technical Account Management portfolio experience. It shows how account health, churn risk, adoption signals, technical risk, playbooks, and next-best actions can be brought together into one operational decision cockpit.

---

## Live Demo

[Open the Customer Account Health Command Center](https://iantheh.github.io/customer-account-health-command-center/)

This live demo is hosted with GitHub Pages and uses fictional sample account data only.

---

## Fictional Demo Scenario

**FlowPilot CRM** is a fictional CRM and workflow automation platform for small and mid-sized service businesses. It helps teams manage contacts, automate follow-up, track stakeholder activity, and improve visibility across customer workflows.

This dashboard represents an internal account health command center used by Customer Success and Technical Account teams at FlowPilot. Nine fictional accounts span industries from legal and healthcare to marketing and property management — covering all four lifecycle stages (Onboarding, Adoption, Renewal, Expansion) and demonstrating how a CSM or TAM would prioritize customer intervention before churn, renewal risk, or technical escalation occurs.

---

## How to Use

1. **Open the live demo:** [Customer Account Health Command Center](https://iantheh.github.io/customer-account-health-command-center/)
2. **Toggle between CSM View and TAM View** in the header to switch scoring models and recommendations.
3. **Read the alert bar** — red alerts are immediate action items; yellow alerts are watch items.
4. **Use the filter bar** to narrow accounts by segment, lifecycle stage, tier, or health status.
5. **Click any account row** to open the detail panel on the right.
6. **Read Health Score Drivers** to understand why an account is Green, Yellow, or Red.
7. **Check the Lifecycle Context card** to see which signals matter most at the current stage.
8. **Review the Signal Spotlight** for the Usage & Adoption and Support Trend visual cards.
9. **Review Churn Risk** for risk level, drivers, renewal window, and alert status.
10. **Check Data Confidence** — shown as a visible banner at the top of the panel body for Medium and Low confidence accounts, with the specific reason and a human review note when applicable.
11. **Use the Risk Heatmap** at the bottom to spot accounts at the intersection of poor health and near-term renewal.
12. **Click "Copy Summary"** to export a plain-text account snapshot for meeting prep or Slack.
13. **Click "Reset Filters"** to return to the full portfolio view at any time.

### Local Use

To run the project locally, download or clone the repository and open `index.html` in any modern browser. No install, server, build step, or external dependency is required.

---

## Features

### Portfolio Dashboard
- **6 KPI cards** — Average health score, at-risk accounts, at-risk ARR, renewals in 90 days, open critical risks, and high churn risk — all update dynamically with role and filter changes
- **Filter bar** — Segment, lifecycle stage, account tier, and health status filters with one-click reset
- **Alert bar** — Up to 5 prioritised alerts with overflow indicator; fires for Red accounts, high churn risk, declining trends, Yellow renewals inside 90 days, stale engagement, and high TAM ticket severity
- **Risk heatmap** — 3×3 grid plotting accounts by health status (Red / Yellow / Green) against renewal proximity (< 30 days / 31–90 days / > 90 days); clickable chips open the detail panel

### Account Table
All columns visible in a horizontally scrollable table. The Account column is sticky. Decision-critical columns appear first. Active filters are visually highlighted with a blue border and dot indicator.

| Column | Description |
|---|---|
| Account | Name and industry (sticky) |
| Health Score | Role-responsive bar and numeric score |
| Status | Green / Yellow / Red badge |
| Trend | ↑ Up / → Stable / ↓ Down |
| Churn Risk | High / Medium / Low badge |
| Playbook | Dynamically computed recommended playbook, colour-coded by priority |
| Next Best Action | Role-specific recommended action |
| Open Risks | Primary risk text with open risk count |
| Last Activity | Date of last recorded touchpoint |
| Segment | SMB / Mid-Market / Enterprise |
| Stage | Onboarding / Adoption / Renewal / Expansion |
| Tier | Tier 1 — Strategic / Tier 2 — Growth / Tier 3 — Scaled |

### Account Detail Panel
Opens on row click with a full right-side drawer. Sections are ordered to surface the decision output first, then the supporting context.

- **Header** — Account name, industry, segment, stage, tier, data confidence label, and trend indicator
- **Data Confidence Banner** — Visible amber or red banner at the top of the panel body when confidence is Medium or Low, showing the specific reason and a human review note
- **Health Score Summary** — CSM score, TAM score, and active view score with status badges
- **Account Overview** — ARR, renewal date, days to renewal, CSM owner, TAM owner
- **Recommended Playbook** — Positioned 3rd for immediate visibility: playbook name, priority, owner, why it was selected, and 3 recommended actions
- **Lifecycle Context** — Stage focus, interpretive paragraph referencing account's actual scores, and watch signals
- **Score Breakdown** — Weighted bar chart for all scoring factors in the active role view
- **Health Score Drivers** — 3–4 role-specific driver cards showing which factors are pushing the score up or down, with written explanations
- **Customer Sentiment** — Score, label (Very Positive / Positive / Neutral / Negative), risk tag when Neutral or Negative, and narrative note
- **Signal Spotlight** — Dedicated visual cards with score bars for Usage & Adoption (adoption, license utilization, implementation progress) and Support Trend (support health, technical stability, ticket risk)
- **Signal Overview** — Relationship signals (stakeholder engagement, sentiment, expansion) and Financial & Renewal signals (renewal risk, resolution time, days to renewal)
- **Open Risks** — All flagged risks listed individually
- **Churn Risk Assessment** — Risk level, renewal countdown, churn alert status, multi-factor driver list, and stale engagement note when applicable
- **30 / 60 / 90-Day Trend Notes** — Narrative context for how the account has moved over time
- **Activity Timeline** — Dated log of key events and interactions
- **Copy Summary** — Exports a plain-text account snapshot including scores, sentiment, churn risk, playbook, and recent notes

---

## CSM View

Focused on business relationship health, adoption, and retention. Designed for Customer Success Managers monitoring sentiment, renewal risk, and expansion readiness.

**CSM Health Score:**

| Signal | Weight |
|---|---|
| Product Adoption | 25% |
| Stakeholder Engagement | 20% |
| Renewal Risk (inverse) | 20% |
| Sentiment | 15% |
| Expansion Potential | 10% |
| Support Health | 10% |

> Renewal Risk is inverse — a higher risk score reduces the health score.

---

## TAM View

Focused on technical stability, implementation health, and support quality. Churn risk and sentiment appear as business context in TAM View but do not affect the TAM score.

**TAM Health Score:**

| Signal | Weight |
|---|---|
| Technical Stability | 25% |
| Ticket Severity (inverse) | 20% |
| Resolution Time | 15% |
| Implementation Progress | 15% |
| License Utilization | 15% |
| Product Adoption | 10% |

> Ticket Severity is inverse — higher severity reduces the health score.

---

## Health Status

| Score | Status |
|---|---|
| 80–100 | 🟢 Green |
| 60–79 | 🟡 Yellow |
| Below 60 | 🔴 Red |

---

## Sentiment Scale

| Score | Label |
|---|---|
| 90–100 | Very Positive |
| 75–89 | Positive |
| 60–74 | Neutral |
| Below 60 | Negative |

---

## Churn Risk

Churn risk (High / Medium / Low) reflects multiple signals — adoption depth, stakeholder engagement, sentiment, support health, renewal proximity, and evidence of business value delivery. It is not driven by a single factor.

A **Churn Alert** is triggered when:
- Churn risk is High, **or**
- Health status is Red, **or**
- Account is Yellow or Red with renewal within 90 days

---

## Stale Engagement Detection

| Tier | Threshold |
|---|---|
| Tier 1 — Strategic | Alert after 30 days of no recorded activity |
| Tier 2 — Growth | Alert after 45 days of no recorded activity |
| Tier 3 — Scaled | Alert after 60 days of no recorded activity |

---

## Data Confidence

Each account shows a **Data Confidence** label — High, Medium, or Low — computed from the recency of the last touchpoint and completeness of engagement signals. The label appears in the panel header. For Medium and Low confidence, a visible inline banner also appears at the top of the panel body showing the specific reason and, for Low confidence, a note that human review is recommended before acting on the signals.

| Level | Triggered When |
|---|---|
| Low | Last activity > 60 days ago, or stakeholder engagement critically low |
| Medium | Last activity > 30 days (Tier 1) or > 45 days (Tier 2/3), or low adoption + engagement combo |
| High | Recent touchpoints with active engagement |

---

## Lifecycle-Aware Context

Each account's detail panel shows an interpretive card based on its current stage:

| Stage | Focus | Key Watch Signals |
|---|---|---|
| Onboarding | Implementation & first value delivery | Implementation Progress, Technical Stability, Stakeholder Engagement |
| Adoption | Usage depth & value realization | Product Adoption, Stakeholder Engagement, Sentiment, License Utilization |
| Renewal | Value confirmation & retention | Renewal Risk, Churn Risk, Sentiment, Stakeholder Engagement |
| Expansion | Growth & strategic partnership | Expansion Potential, License Utilization, Stakeholder Engagement |

---

## Playbook Mapping

Each account is mapped to a specific playbook computed dynamically from its current health signals and active role view. The playbook updates automatically when switching between CSM View and TAM View.

### CSM Playbooks

| Playbook | Triggered When | Priority |
|---|---|---|
| Customer Save Plan | Churn risk is High AND health status is Red | High |
| Executive Re-Engagement | Stakeholder engagement score < 55 | High |
| Renewal Readiness | Renewal within 90 days AND Yellow or Red health | Medium |
| Adoption Recovery | Product adoption score < 75 (when no higher-priority signal exists) | Medium |
| Expansion Readiness | Green health AND expansion potential ≥ 70 | Low |

### TAM Playbooks

| Playbook | Triggered When | Priority |
|---|---|---|
| Escalation Management | Ticket severity score ≥ 75 | High |
| Technical Risk Review | Technical stability score < 50 | High |
| Implementation Recovery | Implementation progress < 65 | Medium |
| Technical Health Review | Ticket severity ≥ 55 OR technical stability < 70 | Medium |
| License Utilization Review | License utilization < 55, or TAM health ≥ 80 (proactive capacity planning) | Low |

Each playbook in the detail panel includes: the playbook name, a written explanation of why it was selected based on that account's actual scores, 3 recommended actions, a suggested owner (CSM / TAM / CSM + TAM), and a priority level.

---

## Sample Accounts

| Account | Industry | Segment | Stage | Tier | CSM | TAM | Churn |
|---|---|---|---|---|---|---|---|
| PeopleFirst HR Partners | Human Resources | Mid-Market | Renewal | Tier 1 | 🔴 Red | 🟡 Yellow | High |
| Brightside Property Group | Real Estate | Enterprise | Expansion | Tier 1 | 🟢 Green | 🟢 Green | Low |
| NovaCare Health Services | Healthcare | Mid-Market | Adoption | Tier 2 | 🟡 Yellow | 🟡 Yellow | Medium |
| Summit Legal Associates | Legal Services | Enterprise | Expansion | Tier 1 | 🟢 Green | 🟢 Green | Low |
| Clearwater Financial Advisors | Financial Services | SMB | Renewal | Tier 3 | 🔴 Red | 🔴 Red | High |
| TechBridge IT Solutions | IT Services | Mid-Market | Adoption | Tier 2 | 🟡 Yellow | 🟡 Yellow | Medium |
| Maple Street Consulting | Management Consulting | SMB | Adoption | Tier 2 | 🟢 Green | 🟢 Green | Low |
| Elevate Marketing Group | Marketing & Creative | SMB | Renewal | Tier 3 | 🟡 Yellow | 🟡 Yellow | Medium |
| Lakewood Wellness Center | Healthcare & Wellness | SMB | Onboarding | Tier 2 | 🟡 Yellow | 🟡 Yellow | Low |

Each account includes full scoring across all 11 dimensions, health score drivers (CSM and TAM), churn risk drivers, sentiment note, lifecycle context, activity timeline, 30/60/90-day trend notes, recommended playbook with rationale, and role-specific next best actions.

---

## What This Demonstrates

### Customer Success Management
- Composite health scoring across adoption, engagement, sentiment, renewal risk, and support health
- Multi-factor churn risk modeling with per-account written driver explanations
- Lifecycle-aware signal interpretation — what matters in Renewal is different from what matters in Adoption
- Playbook-based decision making triggered by specific risk signals, not generic rules
- Stale engagement detection with tier-appropriate urgency thresholds
- Data confidence awareness — surfacing when account signals may be stale or incomplete
- Renewal and retention management with days-to-renewal, churn alerts, and financial risk visibility
- Next-best-action thinking at the per-account, per-role level

### Technical Account Management
- TAM-specific health model weighted toward stability, ticket severity, resolution time, and implementation progress
- Support trend visibility with dedicated visual card showing ticket risk, support health, and technical stability
- Implementation progress tracking with timeline context and TAM-specific score drivers
- License utilization as a TAM signal for capacity planning and expansion conversations
- High ticket severity alerts scoped to TAM View only
- Clean separation of business risk (churn, sentiment) from technical health score

### Technical Portfolio Skill
- Built with plain HTML, CSS, and JavaScript — no frameworks, no build tools, no dependencies
- Fully role-responsive: switching views recalculates all scores, KPIs, alerts, table headers, and recommendations
- All state managed in a single JavaScript object; renders are pure functions of that state
- Responsive layout with mobile overlay for the detail panel

---

## Real-World Data Sources

In a production environment, this dashboard would pull from multiple customer-facing systems. The table below maps each signal category to its likely source and notes whether it can be automated or requires human input.

| Signal Category | Likely Source | Automation | Human Input |
|---|---|---|---|
| Account owner, ARR, renewal date, segment, tier | CRM (Salesforce, HubSpot) | ✓ Automated | — |
| Contacts, lifecycle stage, opportunity history | CRM | ✓ Automated | Stage transitions often require CSM judgment |
| Active users, feature adoption, workflow completion | Product analytics (Mixpanel, Amplitude, Pendo) | ✓ Automated | — |
| Usage trends, license utilization | Product analytics or billing system | ✓ Automated | — |
| Ticket volume, severity, escalation history | Support platform (Zendesk, Intercom, Jira) | ✓ Automated | Severity classification may require manual review |
| Resolution time, recurring issue patterns | Support platform | ✓ Automated | — |
| Health scores, playbook assignments, risk flags | Customer success platform (Gainsight, ChurnZero, Totango) | Partial | CSMs set thresholds and flag exceptions |
| Success plans, lifecycle milestones, account notes | Customer success platform | — | CSM/TAM authored |
| Contract value, renewal status, payment issues | Billing/subscription system (Stripe, Zuora, Chargebee) | ✓ Automated | — |
| Downgrade risk, churn signals from billing | Billing/subscription system | Partial | Requires interpretation alongside health signals |
| Stakeholder engagement, executive sentiment | Meeting notes, email, QBR records | — | CSM/TAM judgment required |
| Business goals, value realization, next steps | QBR documents, success plan notes | — | CSM/TAM authored |

### Automated vs. Human Signals

Some signals — usage, tickets, license data — update continuously from integrated systems. Others — sentiment, stakeholder engagement, meeting notes, and playbook rationale — require CSM or TAM input because they capture context that no tool can observe directly.

The purpose of a dashboard like this is to combine both layers: objective product and support data alongside human judgment about relationships, goals, and risk. Neither alone is sufficient for accurate account health assessment.

In this demo, all signals are represented as static scores to illustrate how the two layers work together in a single prioritisation view.

---

## Future Improvements

- Add column sorting to the account table
- Export full portfolio view to CSV
- Build sparkline charts for health score history per account
- Add a QBR preparation wizard in the detail panel
- Add search/filter by account name or owner name
- Build a weekly digest email template generator from current portfolio state
- Add keyboard navigation support

---

> **All data is fictional.** Every account, company name, score, and detail in this dashboard was created for demonstration purposes only. No real customer data is used or represented. FlowPilot CRM is a fictional product.
