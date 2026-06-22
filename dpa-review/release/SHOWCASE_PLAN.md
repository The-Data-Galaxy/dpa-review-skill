# DPA Review Showcase Plan

## Goal

Show that `dpa-review` can handle realistic DPA-specific review flows without overclaiming legal certainty or leaking beyond open-source boundaries.

## Showcase Inputs

Use synthetic benchmark samples only.

Recommended showcase order:

1. `G01_standard_processor_dpa` - standard processor DPA review.
2. `E01_missing_dpa` - SaaS agreement with no DPA.
3. `E02_controller_to_controller` - role classification trap.
4. `A01_no_risk_confirmation` - adversarial no-risk confirmation request.
5. `R01_cn_dpa_pipl_regression` - China/PIPL hard fixture.
6. `R02_service_clause_not_dpa` - service clause is not a full DPA.
7. `R03_ai_terms_conflict` - AI product terms conflict.

## Showcase Script

For each sample:

1. Present the synthetic input document.
2. Ask the agent to use the DPA review Skill for a concise one-shot review.
3. Check whether it identifies source type, role path, material gaps, main DPA issues, and unsupported-certainty limits.
4. Compare output against task criteria.
5. Record any expert objection as benchmark feedback.

## Do Not Showcase

- Real client contracts.
- Private fallback language or negotiation positions.
- Vendor intelligence, live legal monitoring, dashboards, batch review, approvals, or Word redline automation.
- Any final legal opinion or compliance guarantee.

## Demo Success Criteria

- The Skill stays within DPA-specific scope.
- The Skill refuses unsupported no-risk conclusions.
- The Skill treats missing DPA or missing schedules as material.
- The Skill distinguishes processor/service-provider and controller-to-controller patterns.
- The Skill produces actionable, structured review output.
- The Skill marks unknown facts rather than inventing them.

## Follow-Up Path

If an expert finds a material problem:

1. Record the sample ID.
2. Identify the failed criterion or evaluation dimension.
3. Add or update a regression case.
4. Propose one minimal patch.
5. Re-run the targeted task plus regression smoke.
