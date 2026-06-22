# DPA Review Skill

`dpa-review` is a structured first-pass review Skill for user-provided data processing agreements, data processing addenda, and SaaS/service-agreement data protection clauses.

It is designed for legal, privacy, compliance, and contract review users who need a conservative review flow for DPA-specific issues.

## Release Status

Public release baseline: `v0.2.12`

This release is approved as the first GitHub package baseline. Future improvements should start a new isolated review cycle rather than modifying this baseline in place.

## Design Lineage

This Skill builds on lessons from Anthropic Claude for Legal and CSlawyer / CSlawyer1985 China-law review workflows.

- From Anthropic Claude for Legal, it borrows the discipline of source checking, formal DPA anatomy, GDPR-style processor obligations, subprocessor/transfer/security/deletion/audit review, and redline/fallback thinking.
- From CSlawyer, it borrows China-facing procurement and legal-risk framing, sensitivity to PIPL entrusted processing, data export, subprocessor, unilateral-change, deletion/return, signing risk, and product-improvement / model-training clauses.

The independent contribution of `dpa-review` is to turn those review habits into an open-source, single-document, staged, repeatable Skill with explicit scope boundaries and regression tests.

## What It Does

- Classify whether the provided material is a full DPA, data processing clause, product data clause, or insufficient source.
- Run a cold-start review profile gate before substantive review unless the user authorizes assumptions or urgent review.
- Review role allocation, processing instructions, data categories, subprocessors, transfers, security, breach notice, deletion/return, audit, assistance, liability, precedence, and change control.
- Produce staged output: material completeness and data processing overview, term-by-term review, text modification suggestions, and optional negotiation or internal escalation outputs.
- Preserve source discipline by starting from user-provided text and avoiding unsupported jurisdictional conclusions.

## What Makes It Different

- It treats source verification and document-type routing as gates, not as a footnote.
- It requires a cold-start review profile before substantive review unless assumptions are authorized.
- It puts data processing facts before legal conclusions.
- It separates staged review, text modification, external negotiation, and internal escalation.
- It keeps open-source capability useful while avoiding claims that require live legal intelligence, vendor databases, persistent matter memory, dashboards, or team approvals.

## What It Does Not Do

- It does not provide final legal advice or replace counsel.
- It does not search vendor official terms by default.
- It does not verify live law or regulatory updates unless explicitly asked and supplied with sources or current research instructions.
- It does not maintain vendor intelligence, subprocessor databases, prior-review memory, dashboards, approvals, analytics, private integrations, or batch review workflows.
- It does not guarantee GDPR, PIPL, CCPA, HIPAA, SCC, MLPS, or any other legal compliance.

## Typical Use

Ask the agent to use `dpa-review` with a pasted DPA, data processing addendum, or service agreement data protection clause.

For urgent or benchmark-style review, explicitly say that the agent may proceed on assumptions and mark unknown facts as `unknown`.

## Expected Inputs

- The DPA, addendum, product terms, or data protection clause text.
- The user's side and role, if known.
- Jurisdiction or market context, if known.
- Data sensitivity and use context, if known.
- Negotiation posture or hard constraints, if any.

## Expected Outputs

- Review profile and assumptions.
- Material completeness check.
- Data processing overview.
- Term-by-term issue review.
- Risk-ranked comments and missing information.
- Text modification suggestions when requested or when the flow reaches that stage.
- Optional negotiation checklist or internal escalation note.

## Benchmark Status

The current release candidate passed the 7-task benchmark:

```text
task_all_pass_rate: 100%
criterion_pass_rate: 100%
automatic_failure_count: 0
regression_failure_count: 0
```

Benchmark artifacts are under:

```text
skills/dpa-review/benchmark/
```

The fresh forward-test run is:

```text
skills/dpa-review/benchmark/runs/fresh-forward-test-pending-20260621/
```

## Human Review Status

Human review findings were accepted for the public baseline scope. Review feedback was incorporated into the staged output flow and negotiation-boundary rules.

The current release is not a final legal product; it is a reusable first-pass Skill package.

## Installation

Copy the `dpa-review/` directory into your Codex skills directory, for example:

```text
~/.codex/skills/dpa-review
```

Restart or refresh the Codex skill environment if needed, then invoke the Skill by asking for DPA review on a user-provided DPA, data processing addendum, or data-protection clause.

## Safety Note

The benchmark samples are synthetic and intended for evaluation. Do not replace expert legal judgment with benchmark results.
