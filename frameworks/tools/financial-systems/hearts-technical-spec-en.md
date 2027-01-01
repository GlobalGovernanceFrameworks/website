# Hearts technical specification

**Review draft · 20 December 2026 · FI-05A**

Interface design · Financial Systems

Use fictional cases for rehearsal. This guide creates no entitlement, award, service or payment commitment.

## Separate the records by purpose

This is a proposed interface contract for review. It does not describe a deployed service. A provider award, worker pay, redemption and confirmation of receipt have different authorities and records.

### Claim intake
**Accept only the facts needed for this decision.** Use a case reference scoped to the payer, agreement reference, authorized provider reference, service period, evidence reference, requested amount and unit, received time and due time. Protect supporting evidence separately. Give the claimant a copy or accessible equivalent.

**Keep out of the decision path.** Exclude Love Ledger entries, thanks, endorsements, contact lists, follower counts, reputation, trust estimates, social absence flags and features derived from any of them. A cached summary or a shared identity that lets an operator reconstruct social links creates the same problem.

**Validate meaning.** Distinguish an original submission, an amendment and a retry. Confirm units, dates and authority before posting. A proposed Leaves award requires separate ecological evidence. Leaves are not subdivisions of a Heart.

### Small fictional example
Claim C17 covers one service period under agreement A4. It requests 30 Hearts for provider P8. Receipt R9 supports part of the service. No personal name or public activity appears. Only an authorized review can decide whether the evidence is sufficient.

---

## Follow the state changes

## Preserve the original submission
Record receipt even when an intake device is offline. On reconnection, reconcile by case and submission references. A repeated request must return the earlier result or a specific conflict for review. It must never post twice.

### Distinguish each decision
1. The reviewer records findings, uncertainty, reasons, rule version, outstanding questions and the next date.
2. The authorized payer separately records any award, amount, unit and date. Route a disputed part for independent review.
3. The settlement operator records the request, terms, available funds, any reversal and the route for failure. Preserve accrued claims through outages.
4. Confirm accessible receipt separately. Correct dependent records after review. Restrict access to case evidence and set an accountable retention and deletion rule.

### Acceptance checks
Run equal claims with a silent profile, a popular profile and the recognition service unavailable. Include old exports and remembered settings. Inspect permitted reads as well as output. A social read fails the design even when the displayed totals match.

Retry C17 with the same receipt and then a corrected amount. Confirm one posting, an explicit correction trail and uninterrupted access to appeal. No test establishes production readiness or real funding.

---

## Walk one record across the interface

Run these examples in an isolated rehearsal. Use invented references, a fixed clock and a copy of the proposed rules. Disable all access to social data, including background jobs and old exports.

### Inputs and expected results
**Receive.** Submission S1 for claim C17 names P8, A4, period 01, receipt R9 and 30 Hearts. The receiving office gives a dated acknowledgement with a deadline. The award amount stays undecided.

**Repeat.** A second device sends S1 unchanged. Return the original acknowledgement. Changing 30 to 32 under S1 raises a conflict. It must leave the first record intact.

**Correct.** An authorized amendment S2 points back to S1. Keep the original receipt time, the reason for correction and the rule used. Tell the claimant what changed and where to challenge it.

**Settle.** Simulate an award of 24 Hearts with the rest disputed. Record the dispute separately. Interrupt settlement after debit and before confirmation. Reconcile against the original transfer reference before any retry.

### Exit criteria
Verify one debit, one usable receipt, a traceable amendment and an open review of the balance. Check access logs for prohibited reads. Repeat with a paper submission. Before live use, define actual permissions, retention, recovery, independent oversight and funded fallback.

## Related drafts

[Financial Systems](https://globalgovernanceframeworks.org/frameworks/financial-systems) · [AUBI](https://globalgovernanceframeworks.org/frameworks/adaptive-universal-basic-income) · [Work in Liberation](https://globalgovernanceframeworks.org/frameworks/work-in-liberation)
