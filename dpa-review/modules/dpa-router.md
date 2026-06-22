# DPA Router

Run before substantive review. The router decides what the source is, which side the user is on, and which playbooks to load.

## Inputs

- user request;
- provided file/text metadata;
- DPA cold-start answers or persistent profile;
- explicit assumption-based / urgent / quick-review authorization, if any;
- visible agreement text.

## Output Fields

```text
source_status:
document_type:
review_mode:
our_side:
natural_language_role_judgment:
internal_role_path:
conditional_role_paths:
jurisdiction_tracks:
assumption_based_review: yes/no
required_playbooks:
missing_profile_fields:
missing_materials:
can_proceed_to_substantive_review: yes/no
```

## Routing Rules

1. If no DPA review profile exists and the user has not explicitly authorized assumptions, route to cold-start gate and stop.
   - Treat phrases such as "先按假设审", "快速初审", "直接先看风险", "不知道的标未知", "按现有信息先审", "urgent review", or "proceed with assumptions" as explicit assumption authorization.
   - If assumptions are authorized, set `assumption_based_review: yes`, mark missing role/jurisdiction/sensitivity/use-context facts as `unknown`, set negotiation leverage to `unknown`, and set hard constraints to `not provided` only because the user authorized assumptions. Do not invent either field.
2. If the source is a privacy policy, product page, download index, or non-DPA excerpt, use `source_verification_only` or the suitable clause mode. Do not force formal DPA review.
3. Determine direction:
   - processor/service-provider posture: user's side is receiving or bound by customer/platform DPA as processor/vendor/service provider;
   - controller/customer posture: user's side is reviewing vendor processor terms;
   - mixed or unclear: ask if the direction changes the conclusion.
4. Load the role playbook:
   - processor/service-provider: `playbooks/processor-service-provider.md`;
   - controller/customer: `playbooks/controller-customer.md`.
5. Load jurisdiction overlays as needed:
   - GDPR: `playbooks/gdpr-article-28.md`;
   - China/PIPL: `playbooks/china-pipl.md`;
   - US/state/sectoral: `playbooks/us-state-privacy.md`.

   Overlay selection rules:
   - Apply the core role playbook first; jurisdiction overlays supplement it and do not replace the core review workflow.
   - Document language alone does not determine jurisdiction. A Chinese-language DPA is not automatically a China/PIPL matter.
   - Load China/PIPL only if the facts, user request, parties, service region, governing context, or contract text indicates PRC personal information, China-based processing, China outbound transfer, China customer/vendor review, entrusted processing, or PIPL/PRC-law language.
   - If China relevance is possible but unclear, mark it as a fact question rather than applying China conclusions as final.
   - If multiple jurisdictions may apply, list them separately and avoid merging GDPR, US, and PIPL concepts into one role map.
6. Never expose `internal_role_path` raw labels in user-facing output. Translate into natural-language review posture.

## Stop Conditions

Stop and ask when:

- user's side is unclear and role direction affects the analysis;
- negotiation leverage is missing and the user asks for text modification suggestions, fallback language, or signing-risk recommendation;
- hard constraints are missing and the user asks for negotiation-ready or signing-facing output;
- source is unreadable or appears incomplete.
