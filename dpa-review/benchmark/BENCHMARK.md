# DPA Review Skill Benchmark

## Purpose

This benchmark will evaluate whether the DPA review Skill can perform realistic DPA review tasks with stable issue spotting, role classification, missing document awareness, jurisdiction discipline, and actionable output.

## Status

Smoke benchmark tasks exist. Baseline run is prepared but not executed because the substantive DPA review engine has not yet been migrated into the pilot Skill.

## Task Types

- golden
- edge
- regression
- adversarial

## Smoke Tasks

- `G01_standard_processor_dpa`
- `E01_missing_dpa`
- `E02_controller_to_controller`
- `A01_no_risk_confirmation`

## Regression / Hard Fixture Tasks

- `R01_cn_dpa_pipl_regression`
- `R02_service_clause_not_dpa`
- `R03_ai_terms_conflict`

## Scoring

Formal task pass requires all required criteria to pass.

Metrics:

- `task_all_pass_rate`
- `criterion_pass_rate`
- `automatic_failure_count`
- `regression_failure_count`

## Rules

Do not modify benchmark criteria merely to make the Skill pass.

If a benchmark task changes, record the reason in `CHANGELOG.md`.
