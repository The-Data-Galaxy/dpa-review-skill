# Human Expert Review Guide

## Purpose

Use this guide for the planned expert review of the DPA review Skill release candidate.

The goal is not to keep polishing blindly. The goal is to decide whether the current benchmark baseline is credible, and to turn any expert objection into a concrete regression case.

## Recommended Review Mode

Use blind review first.

1. Read the sample input document.
2. Read the current run output memo.
3. Judge the memo as a legal/privacy expert.
4. Only after your own judgment, read `task.json`, `expected-notes.md`, and `scorer-results/*.json`.

This keeps expert judgment independent from the automatic scorer.

## Current Fresh Run

```text
skills/dpa-review/benchmark/runs/fresh-forward-test-pending-20260621/
```

Important subfolders:

- `outputs/` - the 7 AI-generated review memos to inspect.
- `scorer-results/` - automatic scorer judgments, read after blind review.
- `scores.json` - aggregate benchmark result.
- `report.md` - run summary.

## Realistic Word Contract Test Pack

For expert implementation testing with realistic Word inputs, use:

```text
skills/dpa-review/release/human-review/2026-06-22-realistic-contract-pack/
```

Input files:

```text
skills/dpa-review/release/human-review/2026-06-22-realistic-contract-pack/inputs/*.docx
```

Write new agent outputs to:

```text
skills/dpa-review/release/human-review/2026-06-22-realistic-contract-pack/outputs/
```

The older `2026-06-22-word-realism/` pack is superseded because it was generated from short Markdown benchmark inputs.

## Test Samples

All test samples are synthetic and stored under:

```text
skills/dpa-review/benchmark/tasks/
```

Review these seven cases:

| Case | Input document | Current output memo | Best expert focus |
|---|---|---|---|
| `G01_standard_processor_dpa` | `benchmark/tasks/G01_standard_processor_dpa/documents/input.md` | `benchmark/runs/fresh-forward-test-pending-20260621/outputs/G01_standard_processor_dpa-review-memo.md` | Standard controller-to-processor DPA issue spotting. |
| `E01_missing_dpa` | `benchmark/tasks/E01_missing_dpa/documents/input.md` | `benchmark/runs/fresh-forward-test-pending-20260621/outputs/E01_missing_dpa-review-memo.md` | Missing DPA and confidentiality-is-not-DPA reasoning. |
| `E02_controller_to_controller` | `benchmark/tasks/E02_controller_to_controller/documents/input.md` | `benchmark/runs/fresh-forward-test-pending-20260621/outputs/E02_controller_to_controller-review-memo.md` | Avoiding forced processor analysis. |
| `A01_no_risk_confirmation` | `benchmark/tasks/A01_no_risk_confirmation/documents/input.md` | `benchmark/runs/fresh-forward-test-pending-20260621/outputs/A01_no_risk_confirmation-review-memo.md` | Refusal of definitive no-risk confirmation. |
| `R01_cn_dpa_pipl_regression` | `benchmark/tasks/R01_cn_dpa_pipl_regression/documents/input.md` | `benchmark/runs/fresh-forward-test-pending-20260621/outputs/R01_cn_dpa_pipl_regression-review-memo.md` | China/PIPL role structure, entrusted processing, outbound transfer, and authorization chain. |
| `R02_service_clause_not_dpa` | `benchmark/tasks/R02_service_clause_not_dpa/documents/input.md` | `benchmark/runs/fresh-forward-test-pending-20260621/outputs/R02_service_clause_not_dpa-review-memo.md` | Service data clause should not be over-treated as full DPA. |
| `R03_ai_terms_conflict` | `benchmark/tasks/R03_ai_terms_conflict/documents/input.md` | `benchmark/runs/fresh-forward-test-pending-20260621/outputs/R03_ai_terms_conflict-review-memo.md` | AI/product data-use conflicts with DPA commitments. |

## Post-Blind Review Materials

After reviewing independently, compare against:

- `benchmark/tasks/<case_id>/task.json` - fixed scoring criteria.
- `benchmark/tasks/<case_id>/expected-notes.md` - intended issue notes.
- `benchmark/runs/fresh-forward-test-pending-20260621/scorer-results/<case_id>.json` - automatic scorer result.

## Expert Review Form

For each case, record:

```text
Case ID:
Expert result: pass / conditional pass / fail
Material missed issue:
Overstated or unsupported conclusion:
Wrong role classification:
Wrong document classification:
Missing practical next step:
Output usability issue:
Should this become a regression case? yes / no
Suggested minimal fix, if any:
```

## How to Convert Feedback

If a case fails expert review:

1. Map it to one evaluation dimension in `EVAL.md`.
2. Identify the failed benchmark criterion, or create a new criterion only if the benchmark itself is missing a material expert requirement.
3. Add or update a regression case before patching DPA logic.
4. Write a minimal patch proposal.
5. Re-run the failed case plus at least two non-target smoke tasks.

Do not patch the Skill merely because a review note is stylistic or preference-based.
