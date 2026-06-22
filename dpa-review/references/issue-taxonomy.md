# Issue Taxonomy

## Risk Levels

`blocking`: prevents meaningful review, signing posture, or launch posture until resolved. Examples:

- DPA body is not provided and only an index/download page is available;
- source is unreadable, dynamic, or incomplete and no pasted text is provided;
- user role / counterparty role cannot be determined and direction affects every recommendation;
- clause directly violates a user-provided hard constraint;
- cross-border transfer is central but no transfer mechanism, SCC, China standard contract, or jurisdiction path is provided;
- high-risk China outbound transfer may occur but recipient, location, or transfer path is unknown;
- AI product terms conflict with the DPA on training, product improvement, prompts/outputs, logs, or retention and no hierarchy resolves the conflict;
- service agreement data clause is used as the only data protection arrangement for high-risk processing without a DPA or equivalent.

`high`: likely blocks signing or needs escalation. Examples:

- processor can process beyond documented instructions;
- broad product improvement or AI training use without sufficient limit or opt-out;
- subprocessors can be added without meaningful notice or objection right;
- cross-border transfer mechanism is absent or mismatched;
- China PIPL export path, separate consent, entrusted processing terms, or localization/security assessment issue is missing where relevant;
- deletion/return right is absent or overridden;
- security obligations are vague for sensitive or high-volume processing;
- audit/assistance rights are practically unusable;
- unilateral change right can weaken core protections.

`medium`: negotiable or controllable with operational mitigations. Examples:

- breach notice lacks exact timing but requires prompt notice;
- audit limited to reports/certifications where risk is ordinary;
- retention periods are not specific but deletion is available;
- subprocessor notice exists but objection procedure is weak;
- DSR assistance is present but cost/timing unclear.

`low`: drafting clarity, formatting, or non-material improvement.

## Source and Material Defects

- `index_page_not_body`
- `missing_main_agreement`
- `missing_dpa_body`
- `missing_security_annex`
- `missing_subprocessor_list`
- `missing_transfer_mechanism`
- `dynamic_page_unreadable`

## Service Clause Issues

- `service_clause_not_full_dpa`
- `broad_derived_data_use`
- `broad_service_improvement_purpose`
- `support_access_too_broad`
- `no_deletion_certificate`
- `no_data_subject_assistance`
- `no_breach_notice`
- `no_subprocessor_terms`
- `no_cross_border_terms`

## China/PIPL Issues

- `entrusted_processing_elements_missing`
- `service_clause_not_full_dpa`
- `broad_derived_data_use`
- `broad_service_improvement_purpose`
- `upstream_authorization_chain_missing`
- `sub_entrusted_processor_general_authorization`
- `china_outbound_facts_missing`
- `data_export_obligations_shifted_to_customer`
- `anonymization_standard_unclear`
- `anonymization_or_deidentification_unclear`
- `reasonable_time_vague`
- `product_optimization_boundary_unclear`
- `support_access_too_broad`
- `ai_data_reuse_ambiguity`

## AI Data Use Issues

- `dpa_ai_terms_conflict`
- `deidentified_data_model_improvement`
- `prompts_outputs_training_ambiguity`
- `abuse_logs_retention`
- `human_review_boundary_unclear`
- `third_party_model_provider_notice_missing`

## Scoring Rubric

Use a 100-point completeness score only when useful:

- Source authority and completeness: 15
- Role/instruction clarity: 15
- Data/purpose limits: 15
- Subprocessors and onward transfer: 10
- Cross-border transfer compliance: 10
- Security controls: 10
- Audit/assistance/DSR support: 10
- Retention/deletion: 8
- Breach notice: 5
- Change control and precedence: 2

Score is not a legal conclusion. It is a review completeness and negotiation-priority signal.

## Jurisdiction Overlays

For GDPR, check:

- Article 28 mandatory processor terms;
- documented instructions;
- confidentiality;
- security measures;
- subprocessor authorization;
- assistance with data subject rights and DPIAs;
- deletion/return;
- audits;
- international transfers.

For China/PIPL, check:

- whether China/PIPL is actually in scope; document language alone is not enough;
- personal information handler / entrusted processor / sub-entrusted processor roles;
- processing purpose, method, personal information categories, retention period, protection measures, and parties' rights/obligations;
- service agreement data-protection clauses that are not complete DPA terms;
- broad customer-data, derived-data, service-improvement, product-optimization, de-identified-data, or model-improvement language;
- upstream authorization chain when the customer is itself an entrusted processor;
- sub-entrusted processor authorization, notice, objection, flow-down terms, and vendor responsibility;
- China outbound transfer fact gaps, recipient/location/transfer path, and vendor assistance;
- sensitive personal information, minors, high-volume, important-data, CIIO, or localization uncertainty where relevant;
- security incident notice, individual-rights assistance, deletion/return, backup deletion, and anonymization/de-identification standards.

## Role-Branch Calibration

The user's legal role changes what counts as a defect.

When the user's side is customer/controller reviewing a vendor processor, prioritize whether the vendor's DPA gives the controller enough protection, visibility, assistance, transfer safeguards, deletion/return, breach notice, and audit rights.

When the user's side is processor/service provider reviewing a controller or platform DPA, prioritize processor-boundary risks:

- controller/platform instructions are unclear, incomplete, or can expand unilaterally;
- processor is made responsible for lawfulness, notices, consents, legal basis, or purpose determination that should remain with the controller;
- data categories or sensitivity are unknown in a way that prevents feasible security, subprocessors, or incident response;
- regional terms are incorporated by URL or missing, creating unclear operational obligations;
- audit, monitoring, assessment, or information rights are overbroad, disruptive, or not protected by confidentiality;
- incident notice timing or content is impractical or forces premature legal conclusions;
- deletion/return lacks feasible execution period, backup cycle, legal-retention exception, or confirmation mechanics;
- subprocessor terms block necessary infrastructure or vendors instead of requiring reasonable flow-downs and disclosure.

Do not characterize ordinary controller-to-processor controls as high risk merely because they impose duties on the processor. The negotiation target is usually scope, procedure, proportionality, confidentiality, feasibility, and controller responsibility for instructions.
