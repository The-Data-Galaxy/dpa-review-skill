# Source Eval Import Run Report

## Run Status

Imported historical e2e pass from the source DPA engine on 2026-06-21.

## Source

```text
/Users/rainbow/Documents/ai-workflow/DPA智能审核引擎/02-样本与评测/evals/dpa-review-lite-evals-v0.1.0/model-outputs/20260621-full-e2e-three-samples/e2e-eval-summary.md
```

## Scope

This run covers the three hard regression tasks imported into the SkillOps benchmark:

| SkillOps Case ID | Source Fixture | Status | Expected Hits |
|---|---|---|---|
| R01_cn_dpa_pipl_regression | CN-DPA-FIXTURE-01 | pass | 10/10 |
| R02_service_clause_not_dpa | CN-SA-FIXTURE-02 | pass | 8/8 |
| R03_ai_terms_conflict | GLOBAL-AI-FIXTURE-05 | pass | 10/10 |

## Metrics

| Metric | Value |
|---|---:|
| task_all_pass_rate | 100% |
| criterion_pass_rate | 100% |
| automatic_failure_count | 0 |
| regression_failure_count | 0 |

## Important Limitation

This is an imported historical run, not a fresh independent run in this SkillOps Core repository. Use it as a traceability baseline and sanity reference, not as final proof that the migrated pilot generalizes.

## Next Step

Run a fresh independent forward-test against the 7-task benchmark. If a failure cluster appears, produce a patch proposal before editing DPA logic.
