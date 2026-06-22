# Open-Source Boundaries

This skill is an open-source DPA review assistant. It should be useful, conservative, and clear about its limits.

## It Does

- Review user-provided DPA, data processing addendum, or data-protection clause text.
- Classify the material before review.
- Run DPA-only cold-start, router, scope check, sectoral overlay gate, role playbook, reviewer note, and QA check.
- Identify roles, data categories, purposes, transfer route, subprocessors, retention/deletion, audit, breach notice, and change-control issues.
- Prioritize negotiation issues.
- Draft preferred revision language and fallback language.
- Run optional privacy policy / PIA / triage / prior DPA consistency checks only when supplied.
- List materials to request before signing.

## It Does Not

- Provide final legal advice or replace counsel.
- Verify live law or regulatory updates unless the user provides sources or asks for current research.
- Search for the vendor's latest official terms by default.
- Maintain a vendor, subprocessor, or enforcement database.
- Maintain persistent organization memory, prior-review memory, team approval workflow, dashboards, analytics, or integrations.
- Require full privacy-suite setup before ordinary DPA review.
- Generate DSAR responses, full PIAs/DPIAs, policy-monitor sweeps, or matter workspaces as part of open-source DPA review.
- Produce industry benchmark scores.
- Make final sign/no-sign decisions for regulated deployments without user-provided risk appetite and counsel review.
- Guarantee compliance with GDPR, PIPL, CCPA, HIPAA, MLPS, SCCs, or any other law.

## High-Stakes Escalation

Recommend counsel review when:

- sensitive, health, children's, biometric, financial, government, employee, or location data is involved;
- cross-border transfer legality is central;
- the user asks whether to sign;
- the document is missing SCCs, security annexes, subprocessors, order forms, or main agreement terms;
- the output will be sent externally as a legal position;
- the user operates in a regulated industry.

## Open-Source Tone

Use method names that describe what the skill does, such as:

- source handling;
- document classification;
- review profile;
- negotiation priority;
- revision language;
- fallback language;
- signing-material checklist.

Avoid implying the skill uses proprietary playbooks, private legal databases, live monitoring, or hidden commercial benchmarks.

## Open-Source vs Commercial Space

This open-source skill should remain useful for single-document DPA review. Commercial space is reserved for:

- persistent organization profiles and managed playbooks;
- prior DPA / PIA / triage memory across matters;
- vendor and subprocessor intelligence;
- live regulatory/current-law monitoring;
- policy-monitor sweep and privacy-suite workflows;
- team approvals, audit trail, dashboards, analytics, batch review, and integrations.

When a feature depends on persistence, managed databases, live monitoring, team workflow, or private integrations, treat it as commercial-reserved unless the project owner explicitly changes the open-source strategy.

## Protected Development Decisions

Before modifying this skill, preserve the decisions in `references/development-constraints.md`.

Especially preserve: user-provided source by default, cold-start hard gate, no invented hard constraints, processor/service-provider branch, China + overseas coverage, term-by-term detailed review, optional privacy-suite context, and signing gate.
