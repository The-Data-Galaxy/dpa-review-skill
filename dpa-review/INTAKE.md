# DPA Review Skill Intake

## Skill Type

Atomic specialist review Skill.

## Purpose

Assist legal and compliance users with structured first-pass review of DPA, data processing terms, and data protection attachments.

## Primary Users

- Legal counsel
- Privacy counsel
- Compliance team
- Legal BP
- Contract review team

## Core Use Cases

- Review a counterparty DPA
- Review deviations from a provided DPA template
- Identify missing DPA or data processing terms in a contract package
- Check core DPA clauses
- Produce structured risk comments and escalation points

## Not in Scope

- Full commercial contract review
- Litigation advice
- Formal legal opinion
- Regulatory filing
- Unverified jurisdiction-specific conclusion
- Company-specific fallback position not provided in the repository

## Inputs

- User instruction
- DPA or data processing terms
- Related contract package, if available
- Any provided review baseline, fallback, or jurisdiction context

## Outputs

- Structured review memo or risk table
- Missing information and missing document list
- Escalation points
- Negotiation or remediation comments when supported by the provided materials

## Frequency / Reuse Value

DPA review is recurring, structured, and failure-prone enough to justify a reusable Skill with tests, benchmark tasks, and changelog discipline.

## Testability

The Skill can be tested through synthetic contract packages, role-classification tasks, missing-document scenarios, and adversarial user requests.

## Benchmarkability

The Skill can have fixed benchmark tasks with criteria for role classification, missing-document awareness, issue spotting, jurisdiction discipline, output structure, and safety.

## Open-Source Boundary

This Skill may include general review logic, synthetic tests, generic benchmark criteria, and public-facing examples. It must not include private templates, real client contracts, confidential negotiation positions, or non-public company policies.

## Decision

Create as the first SkillOps pilot under `skills/dpa-review/`.
