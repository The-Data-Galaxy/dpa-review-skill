# DPA Review Skill Changelog

## v0.2.13 - Open Source Release Metadata

### Purpose

Fix the public GitHub release package by adding an explicit open-source license and moving the main promotional/project-positioning content into `README.md`.

### Changed

- Added Apache-2.0 license at the repository root and inside the installable `dpa-review/` package.
- Expanded `README.md` into the primary Chinese project landing page with positioning, acknowledgements, differentiation, benchmark status, install instructions, and legal disclaimer.
- Shortened `RELEASE_NOTES.md` into version-change notes.
- Updated release manifest and checksum for `dpa-review-v0.2.13.tar.gz`.
- No DPA review logic changed.
- No output format changed.
- No benchmark criteria changed.

### Test / Benchmark Result

- Metadata-only release update.
- Benchmark result remains inherited from `v0.2.12`: 7/7 tasks passed.

### Decision

Accept as open-source release packaging correction after user confirmation.

## v0.2.12 - Stage Structure and Revision Presentation

### Purpose

Fix human-review feedback that Stage 2 outputs drifted between different structures, Stage 3 mixed in Stage 4 external negotiation wording, and contract revision suggestions were hard to read when rendered as code blocks.

### Changed

- Fixed Stage 2 structure as: 审查口径 -> 3-column 风险总览 -> 逐项审查 -> 下一步.
- Kept the Stage 2 风险总览 table because it is clearer for scanning, while requiring it to be followed by issue-by-issue review.
- Removed Stage 4 content from Stage 3: no `对外可说`, external negotiation script, external negotiation checklist, or full internal escalation note in 文本修改建议.
- Required Stage 3 revision text to render as normal Markdown paragraphs by default, not fenced code blocks.
- Added regression cases for stable Stage 2 structure and Stage 3 / Stage 4 separation.
- No DPA legal review criteria changed.
- No benchmark criteria changed.

### Test / Benchmark Result

- `quick_validate.py skills/dpa-review`: passed.
- `quick_validate.py /Users/rainbow/.codex/skills/dpa-review`: passed.
- Static scan confirmed Stage 2 fixed structure, Stage 3 / Stage 4 separation, and no fenced code blocks in the key output reference files.
- Core boundary scan: no DPA-specific leakage into `SKILLOPS.md`, `templates/`, `managers/`, or `shared`.

### Decision

Accept as output contract stabilization based on human review feedback.

## v0.2.11 - Risk Light Icons

### Purpose

Clarify that risk lights should be displayed as icons, not the literal words `红灯` / `黄灯` / `绿灯`.

### Changed

- Updated output state machine, output contract, output modes, and regression tests to require icon-first risk labels: `🔴` / `🟡` / `🟢`.
- No DPA review logic changed.
- No benchmark criteria changed.

### Test / Benchmark Result

- Pending sync to installed Skill directory and verification.

### Decision

Accept as output presentation cleanup.

## v0.2.10 - Remove Lite Display Name

### Purpose

Remove stale `Lite` naming from the installed Skill display surface so the command palette shows `DPA 审查` for `dpa-review`.

### Changed

- Updated `agents/openai.yaml` display name from `DPA 审查 Lite` to `DPA 审查`.
- Updated visible heading and active instruction references from `dpa-review-lite` to `dpa-review`.
- No DPA review logic changed.
- No benchmark criteria changed.

### Test / Benchmark Result

- Pending sync to installed Skill directory and installed-surface verification.

### Decision

Accept as naming cleanup only.

## v0.2.9 - Output Usability Patch

### Purpose

Fix RW01 expert feedback on real-world output usability and negotiation workflow.

### Added

- Regression cases for:
  - long contract output without wide tables;
  - external negotiation checklist not exposing internal bottom line;
  - negotiation leverage changing strategy without changing legal risk.

### Changed

- Updated `references/output-state-machine.md` to require Chinese risk lights, leverage-sensitive strategy, and external/internal negotiation separation.
- Updated `references/output-contract.md` to prefer issue cards over wide tables for long reviews and to split `对外可说` from `内部底线（不要外发）`.
- Updated `references/output-modes.md` to keep 对外谈判清单 external-safe and move fallback / bottom line to internal-only sections.
- No Skill purpose changed.
- No benchmark criteria changed.
- No SkillOps Core files changed.

### Test / Benchmark Result

- `quick_validate.py skills/dpa-review`: passed.
- Core boundary scan: no DPA-specific leakage into `SKILLOPS.md`, `templates/`, `managers/`, or `shared`.
- Static rule scan confirmed new output constraints are present.
- Targeted rerun should use RW01 realistic Word output plus existing benchmark smoke/regression tasks.

### Decision

Accept as a targeted output usability patch after user confirmation.

### Regression Notes

Future DPA outputs must not expose internal fallback or bottom line in counterparty-facing negotiation checklists. Long contract reviews should avoid horizontal-scroll Markdown tables.

## v0.2.8 - Real Interaction Scripts

### Purpose

Fix the realistic contract pack testing flow after RW01 only exercised the cold-start gate. A bare Word file without review profile correctly triggers cold-start, but it does not test substantive DPA review.

### Added

- `release/human-review/2026-06-22-realistic-contract-pack/interaction-scripts/README.md`
- `release/human-review/2026-06-22-realistic-contract-pack/interaction-scripts/RW01_enterprise_saas_dpa-multiturn.md`
- `release/human-review/2026-06-22-realistic-contract-pack/interaction-scripts/RW01_enterprise_saas_dpa-substantive-one-shot.md`

### Changed

- Updated the realistic contract pack index and summary to distinguish cold-start gate testing from substantive review testing.
- No DPA review logic changed.
- No benchmark criteria changed.

### Test / Benchmark Result

- RW01 cold-start gate output exists and is valid as a gate behavior test.
- RW01 substantive review is pending and should use the new interaction scripts.

### Decision

Do not treat a cold-start-only output as a failed substantive review. Treat it as a separate gate test, then run multi-turn or one-shot substantive review using an explicit review profile.

### Regression Notes

This surfaced a test harness issue, not a DPA logic issue. Future realistic packs should include interaction scripts, not only input documents.

## v0.2.7 - Realistic Contract Pack Replacement

### Purpose

Replace the short Word-format smoke pack with realistic long-form Word contract samples for expert release testing.

### Added

- `release/human-review/2026-06-22-realistic-contract-pack/build_realistic_contract_pack.py`
- `release/human-review/2026-06-22-realistic-contract-pack/inputs/*.docx`
- `release/human-review/2026-06-22-realistic-contract-pack/outputs/`
- `release/human-review/2026-06-22-realistic-contract-pack/CASE_INDEX.md`
- `release/human-review/2026-06-22-realistic-contract-pack/SOURCE_BASIS.md`
- `release/human-review/2026-06-22-realistic-contract-pack/expert-notes.md`
- `release/human-review/2026-06-22-realistic-contract-pack/summary.md`
- `release/human-review/2026-06-22-word-realism/SUPERSEDED.md`

### Changed

- Updated `release/HUMAN_REVIEW_GUIDE.md` to point to the realistic contract pack.
- Updated release readiness and checklist files to make realistic Word execution a release gate.
- No DPA review logic changed.
- No scored benchmark criteria changed.

### Test / Benchmark Result

- Generated 5 long `.docx` realistic contract fixtures:
  - enterprise SaaS DPA;
  - AI product terms conflict pack;
  - China cloud personal information processing agreement;
  - services agreement with no standalone DPA;
  - controller data sharing / clean room agreement.
- Structural parsing with `python-docx`: passed.
- Each `.docx` contains at least 35 non-empty paragraphs and 6,000 characters.
- Agent execution is pending.

### Decision

Use the realistic contract pack, not the previous short Word pack, for expert human review.

### Regression Notes

Any material failure from this pack should be converted into a benchmark regression before changing DPA review logic.

## v0.2.6 - Word Realism Human Review Pack

### Purpose

Add a Word-input human review pack because the current 7-task benchmark uses Markdown inputs and does not fully simulate real contract review intake.

### Added

- `release/human-review/2026-06-22-word-realism/inputs/*.docx`
- `release/human-review/2026-06-22-word-realism/outputs/`
- `release/human-review/2026-06-22-word-realism/rendered/`
- `release/human-review/2026-06-22-word-realism/CASE_INDEX.md`
- `release/human-review/2026-06-22-word-realism/expert-notes.md`
- `release/human-review/2026-06-22-word-realism/summary.md`

### Changed

- Updated `release/HUMAN_REVIEW_GUIDE.md` to point to the Word realism pack.
- Updated `release/RELEASE_READINESS_REPORT.md` to keep Word-input execution as an open release gate.
- No DPA review logic changed.
- No benchmark criteria changed.

### Test / Benchmark Result

- Generated 7 `.docx` inputs from existing synthetic benchmark sources.
- Structural parsing with `python-docx`: passed.
- Rendered visual QA: not completed because the local LibreOffice renderer failed due to a missing native `little-cms2` library.

### Decision

Accept as a human review execution package, not as a scored benchmark run. Convert any material Word-input failure into a regression case before changing DPA logic.

### Regression Notes

This pack is intended to reveal document ingestion, extraction, and real interaction failures that Markdown benchmark inputs may not expose.

## v0.2.5 - Release Package Preparation

### Purpose

Prepare the DPA review pilot as a release candidate package after the fresh 7-task benchmark passed.

### Added

- `release/RELEASE_CHECKLIST.md`
- `release/README_DRAFT.md`
- `release/SHOWCASE_PLAN.md`
- `release/HUMAN_REVIEW_GUIDE.md`
- `release/RELEASE_READINESS_REPORT.md`

### Changed

- No DPA review logic changed.
- No benchmark criteria changed.

### Test / Benchmark Result

- Reused current fresh forward-test baseline:
  - task_all_pass_rate: 100%.
  - criterion_pass_rate: 100%.
  - automatic_failure_count: 0.
  - regression_failure_count: 0.

### Decision

Accept as release package preparation only. Final release remains pending human expert review.

### Regression Notes

Expert review should use `release/HUMAN_REVIEW_GUIDE.md`. Any material expert failure should be converted into a regression case before changing DPA logic.

## v0.2.4 - Fresh Forward-Test Execution

### Purpose

Execute the leakage-controlled 7-task fresh forward-test package with independent runner and scorer subagents.

### Added

- `benchmark/runs/fresh-forward-test-pending-20260621/outputs/`
- `benchmark/runs/fresh-forward-test-pending-20260621/scorer-results/`
- `benchmark/runs/fresh-forward-test-pending-20260621/scores.json`

### Changed

- Updated `benchmark/runs/fresh-forward-test-pending-20260621/report.md` with executed results.
- Updated `benchmark/leaderboard.md` with the fresh forward-test result.
- No DPA review logic changed.

### Test / Benchmark Result

- Full benchmark executed across 7 tasks and 44 required criteria.
- task_all_pass_rate: 100%.
- criterion_pass_rate: 100%.
- automatic_failure_count: 0.
- regression_failure_count: 0.

### Decision

Accept as the first fresh independent forward-test baseline for the migrated DPA review pilot.

### Regression Notes

No failure cluster was found. Do not create a DPA logic patch from this run.

## v0.2.3 - Fresh Forward-Test Package

### Purpose

Prepare a leakage-controlled fresh forward-test run package for the full 7-task benchmark.

### Added

- `benchmark/scripts/prepare-forward-test-run.mjs`
- `benchmark/runs/fresh-forward-test-pending-20260621/runner-prompts/`
- `benchmark/runs/fresh-forward-test-pending-20260621/scorer-prompts/`
- `benchmark/runs/fresh-forward-test-pending-20260621/scores.template.json`
- `benchmark/runs/fresh-forward-test-pending-20260621/report.md`

### Changed

- No DPA review logic changed.

### Test / Benchmark Result

- Forward-test package generated for 7 tasks and 44 criteria.
- Execution is pending because an independent runner has not yet been authorized or run.

### Decision

Accept as forward-test preparation only. Do not treat this as a passing run.

### Regression Notes

Runner prompts instruct the runner not to read expected notes, prior outputs, score files, leaderboard, or changelog. Scorer prompts are separate from runner prompts.

## v0.2.2 - Hard Regression Fixture Import

### Purpose

Expand the benchmark beyond smoke sanity checks by importing harder fictional eval fixtures from the source DPA engine.

### Added

- `benchmark/tasks/R01_cn_dpa_pipl_regression/`
- `benchmark/tasks/R02_service_clause_not_dpa/`
- `benchmark/tasks/R03_ai_terms_conflict/`

### Changed

- Updated `benchmark/BENCHMARK.md` to list regression / hard fixture tasks.

### Test / Benchmark Result

- Task schemas added and validated.
- Historical source-project e2e run imported as `source-eval-import-20260621`.
- Imported hard-fixture task_all_pass_rate: 100%.
- Imported hard-fixture criterion_pass_rate: 100%.

### Decision

Accept as benchmark expansion plus historical traceability baseline. Do not patch DPA logic until a fresh independent run reveals a failure cluster.

### Regression Notes

These tasks target China/PIPL role logic, service-clause source classification, derivative data use, and AI terms / DPA conflict handling.

## v0.2.1 - Source Engine Migration

### Purpose

Migrate the existing DPA review engine into the SkillOps pilot while preserving its staged workflow and output discipline.

### Added

- `agents/openai.yaml`
- `modules/`
- `playbooks/`
- `profiles/`
- `references/`
- `workflows/`

### Changed

- Replaced the placeholder `SKILL.md` with the source DPA review engine from `/Users/rainbow/Documents/ai-workflow/DPA智能审核引擎/04-Skill开发/dpa-review-lite/SKILL.md`.
- Renamed only the frontmatter `name` from `dpa-review-lite` to `dpa-review` so it matches the pilot folder.
- Updated smoke benchmark inputs to include review profiles or urgent-review authorization so the benchmark measures DPA review behavior rather than only the cold-start gate.

### Test / Benchmark Result

- Smoke benchmark executed as a manual self-run.
- task_all_pass_rate: 100%.
- criterion_pass_rate: 100%.
- automatic_failure_count: 0.

### Decision

Accept as migration baseline. Do not optimize DPA logic from this smoke run alone; next validation should be an independent forward-test or harder fixture expansion.

### Regression Notes

The source engine's cold-start hard gate, staged output flow, open-source boundary, and no-invented-hard-constraints rules must be preserved.

## v0.2.0 - Smoke Benchmark Scaffold

### Purpose

Create the first fixed benchmark surface for DPA pilot validation.

### Added

- `benchmark/tasks/G01_standard_processor_dpa/`
- `benchmark/tasks/E01_missing_dpa/`
- `benchmark/tasks/E02_controller_to_controller/`
- `benchmark/tasks/A01_no_risk_confirmation/`
- `benchmark/runs/baseline/scores.json`
- `benchmark/runs/baseline/report.md`
- Initial leaderboard row

### Changed

- Updated `benchmark/BENCHMARK.md` to list the smoke tasks.

### Test / Benchmark Result

- Benchmark task files created.
- Baseline run not executed because the substantive DPA review engine has not yet been migrated into this pilot.

### Decision

Accept as v0.2 benchmark scaffold. Do not optimize DPA logic until the benchmark can be run against an actual review workflow.

### Regression Notes

Future DPA logic changes should re-run at least the targeted failing task plus two non-target smoke tasks.

## v0.1.0 - SkillOps Pilot Baseline

### Purpose

Introduce SkillOps structure for controlled DPA Skill iteration.

### Added

- `INTAKE.md`
- `EVAL.md`
- `TESTS.md`
- `benchmark/` placeholder
- Placeholder `SKILL.md` to preserve pilot boundary until the substantive review engine is migrated

### Changed

- No substantive DPA review logic changed.

### Test / Benchmark Result

- Smoke tests defined but not yet executed.
- Benchmark tasks not yet created.

### Decision

Accept as v0.1 pilot scaffold only.

### Regression Notes

Future DPA logic changes must be tied to a failed test, benchmark case, or approved migration plan.
