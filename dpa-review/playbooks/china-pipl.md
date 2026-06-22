# China / PIPL DPA Overlay

Use this overlay only when China/PIPL is actually in scope. Do not apply it merely because the document is written in Chinese.

Trigger this overlay when the facts or text indicate one or more of the following:

- PRC personal information is processed;
- processing happens in China;
- personal information collected or generated in China may be accessed, stored, transferred, or supported outside China;
- a China customer/vendor review is requested;
- the text references PIPL, PRC law, entrusted processing, personal information export, China SCC, security assessment, certification, CIIO, important data, or China service regions.

This overlay supplements the core DPA review workflow. It does not replace the global DPA checklist, role playbooks, source verification rules, or output contract.

For open-source use, keep the output at issue-spotting and contract-review level. Do not provide a full China data export filing analysis, important-data classification, CIIO determination, regulated-industry opinion, MLPS assessment, or government filing advice.

---

## 1. Material classification first

Before applying PIPL analysis, classify the material:

| Material type | Review mode |
|---|---|
| Formal DPA / 数据处理附则 / 数据处理协议 | `formal_dpa_review` |
| Service agreement clause titled 用户业务数据 / 客户数据 / 数据保护 / 数据安全 / 用户信息 / 产品数据 | `service_clause_review` |
| Product-specific data clause | `product_data_clause_review` |
| Download or index page only | `source_verification_only` |
| Privacy policy only | Do not treat as DPA |
| Single clause only | `atomic_clause_review` |

A service agreement data clause is not a complete entrusted-processing agreement unless it contains the core entrusted-processing elements below.

---

## 2. China/PIPL role map

Use China/PIPL role language when China law is in scope.

### Personal information handler

The party that independently determines the processing purpose and method.

Review whether the customer, platform, vendor, or another party determines:

- why the personal information is processed;
- how it is processed;
- whether personal information is used for independent account, billing, security, analytics, service improvement, model improvement, or compliance purposes.

### Entrusted processor

A party processing personal information according to the personal information handler's agreement or instruction.

Review whether the vendor:

- processes only within the agreed purpose, method, scope, and retention period;
- follows customer instructions;
- returns or deletes personal information after completion, termination, or when the purpose is no longer necessary;
- limits sub-entrusted processing;
- assists with individual rights and security incidents.

### Sub-entrusted processor

A downstream processor engaged by the entrusted processor.

Review whether the contract provides:

- prior consent or general authorization;
- notice of new sub-entrusted processors;
- meaningful objection right;
- flow-down obligations;
- vendor responsibility for sub-entrusted processors;
- limits on onward transfer and overseas support.

### Mixed role

Vendors often act as entrusted processor for customer content but independent handler for account, billing, security, abuse-prevention, diagnostic, telemetry, or operational data.

When roles are mixed, separate:

1. customer-controlled personal information;
2. vendor-controlled account / operational / security information;
3. derived, aggregated, de-identified, or anonymized data;
4. third-party or sub-entrusted processor data flows.

---

## 3. Entrusted processing checklist

For formal DPA / 数据处理附则 review, check whether the text covers:

- processing purpose;
- processing method;
- personal information categories;
- data subject categories, where relevant;
- retention period;
- protection measures;
- parties' rights and obligations;
- processing only within the agreed scope;
- return or deletion after completion, termination, or purpose no longer needed;
- sub-entrusted processing limits;
- assistance with personal information rights requests;
- assistance with security incidents;
- priority over conflicting main-agreement terms.

Flag as issues when:

- purpose is stated as "providing and improving services" without boundaries;
- processing method or categories are missing;
- retention is vague;
- deletion covers only active systems and not backups/logs;
- security measures are only "reasonable" or "industry standard";
- incident notice is only "within a reasonable time";
- assistance is only "commercially reasonable" with no timeline;
- vendor responsibility for sub-entrusted processors is capped or unclear.

---

## 4. Service agreement data-protection clauses

In China-facing contracts, standalone DPA terms may be absent. Data-protection language may appear inside a service agreement as:

- 用户业务数据;
- 客户数据;
- 数据保护;
- 数据安全;
- 用户信息;
- 产品数据;
- 云服务衍生数据;
- 日志数据;
- 运营数据.

Use `service_clause_review` if the clause is not a complete DPA.

The review should state:

- what the clause covers;
- what it does not cover;
- why it is not enough to replace a full data processing addendum, if applicable;
- what documents or clauses should be requested before signing or launch.

Check whether the service clause covers:

- data ownership or control;
- user business data / customer data definition;
- vendor operational data, derived data, logs, diagnostics, configuration, billing, metrics, support tickets, and aggregated data;
- technical support or troubleshooting access;
- deletion, return, backup deletion, migration, and termination treatment;
- third-party disclosure, affiliates, sub-entrusted processors, or service providers;
- security measures;
- incident notice;
- individual rights assistance;
- cross-border transfer or service region;
- priority over conflicting main-agreement terms.

If incomplete, request a DPA / data processing addendum, security annex, subprocessor list, cross-border transfer materials, deletion terms, incident notice terms, and personal information rights assistance terms.

---

## 5. Responsibility transfer risk

Flag clauses that shift all legality, notice, consent, data-source, sensitive-data, and cross-border obligations to the customer while the vendor keeps broad rights to use:

- operational logs;
- derived data;
- diagnostics;
- support records;
- telemetry;
- product analytics;
- aggregated statistics;
- de-identified data;
- service improvement data.

The issue is usually imbalance. The customer may have responsibility for lawful source and notice, but it cannot discharge those obligations without vendor transparency on data categories, recipients, service regions, retention, onward transfer, and security measures.

Preferred position:

- customer remains responsible for user-facing lawfulness and notice;
- vendor must disclose what the customer needs to assess and document compliance;
- vendor's independent uses must be separated from entrusted processing.

---

## 6. Service improvement / product optimization

Flag broad language such as:

- service improvement;
- product optimization;
- operation strategy analysis;
- benchmarking;
- quality assessment;
- model improvement;
- de-identified or aggregated data reuse;
- independent data products.

Distinguish:

| Purpose | Review posture |
|---|---|
| Service delivery | usually acceptable if necessary |
| Security and stability | usually acceptable if limited |
| Technical support | acceptable with access control and authorization |
| Billing and operation | acceptable if limited to necessary data |
| Product analytics | needs clear boundary |
| Marketing / profiling | higher scrutiny |
| Model training or model improvement | requires explicit review and stronger contract limits |
| Independent data products | not acceptable without clear authorization and legal basis |

Preferred position: limit operational logs and diagnostics to service delivery, security, support, compliance, reliability, and billing unless broader use is expressly accepted.

---

## 7. Deletion, de-identification, and anonymization

Flag clauses such as:

- "delete or anonymize within a reasonable period";
- backup deletion without time limit;
- deletion only from active systems;
- no deletion certificate;
- anonymization and de-identification used interchangeably;
- retention of de-identified data for broad new purposes.

Ask for:

- deletion timeline;
- backup deletion cycle;
- isolation / no-restore commitment for backup data;
- legal retention exception;
- deletion proof or confirmation where reasonable;
- de-identification standard;
- anonymization standard if the vendor claims data is no longer personal information;
- no re-identification commitment.

---

## 8. Sensitive personal information and high-risk processing

Flag higher risk where the text or context suggests:

- biometrics;
- health or medical information;
- financial account information;
- precise location;
- identity documents;
- minors under 14;
- voiceprint, facial image, or biometric template;
- systematic tracking;
- automated decision-making with significant individual impact;
- high-volume data;
- regulated or critical systems.

Open-source review should not decide the full regulatory path. It should flag the issue and recommend legal / DPO / security review where needed.

---

## 9. Individual rights and assistance

Check whether the vendor assists with:

- access;
- copy;
- correction;
- deletion;
- withdrawal of consent;
- explanation of processing rules;
- complaint handling;
- direct requests received by the vendor.

Flag when assistance is only "commercially reasonable", has no timeline, is charged for ordinary legal obligations, or depends entirely on customer product configuration.

---

## 10. Personal information security incidents

Check whether the text covers:

- incident definition;
- notification trigger;
- notification timing;
- information to be provided;
- rolling updates;
- mitigation cooperation;
- regulator / individual notification support;
- post-incident remediation.

Flag:

- "within a reasonable time" with no outer limit;
- notice only after full confirmation or completed investigation;
- no updates as facts develop;
- no support for legally required notifications.

Preferred position: notice without undue delay, with a concrete outside time limit for higher-risk processing and rolling updates as information becomes available.

---

## 11. China outbound transfer issue spotting

Use this section when personal information collected or generated in China may be provided outside China or accessed from outside China.

Do not decide the transfer path without facts. First identify:

- whether personal information is collected or generated in China;
- whether the recipient is outside China;
- whether remote access from outside China occurs;
- whether overseas hosting, support, subprocessors, models, or plugins are used;
- service region and storage location;
- data categories and data subject categories;
- sensitive personal information volume;
- annual transfer volume;
- important data uncertainty;
- CIIO uncertainty;
- recipient identity, location, purpose, method, retention, and onward transfer;
- whether an exemption, security assessment, standard contract, certification, or other path may be relevant.

For open-source contract review, check whether the text identifies:

- overseas recipient;
- contact method;
- processing purpose and method;
- personal information categories;
- retention period;
- storage / service location;
- onward transfer;
- individual rights channel;
- security measures;
- incident notice;
- assistance from vendor or overseas recipient.

Flag when all transfer obligations are shifted to the customer while the vendor controls recipients, service regions, remote support, or subprocessors.

Do not state that a specific path is sufficient unless facts are complete and the user asks for legal analysis.

---

## 12. Important data, CIIO, and localization uncertainty

Do not make a final important-data or CIIO determination from contract text alone.

Flag uncertainty where:

- customer is in a regulated or critical sector;
- data may include important data;
- customer may be a CIIO;
- high-volume personal information is involved;
- contract allows overseas storage, support, or access.

Output should say what facts are needed and whether legal / DPO / security escalation is required.

---

## 13. AI and automated processing

When AI or automated processing appears, check:

- prompts;
- outputs;
- knowledge bases;
- embeddings;
- logs and traces;
- evaluation datasets;
- model training;
- model improvement;
- human review;
- plugin calls;
- third-party model providers;
- cross-border model routing.

Flag:

- no distinction between service delivery and model improvement;
- unclear use of prompts, outputs, private knowledge bases, or logs;
- no opt-out or admin control;
- deletion does not cover logs, traces, embeddings, or derived datasets;
- third-party model providers are not disclosed;
- human review lacks access controls.

DPA and AI product terms should be reviewed together. Do not conclude "no training risk" based only on the DPA if AI terms say otherwise.

---

## 14. Output calibration

When China facts are incomplete, do not overstate compliance.

Use formulations such as:

- "The current text is not enough to determine the China transfer path."
- "This is a service agreement data-protection clause, not a complete entrusted-processing agreement."
- "The final assessment depends on data categories, volume, role, service region, and recipient information."
- "The customer cannot confirm its own obligations without vendor transparency on recipients, locations, sub-entrusted processors, retention, and security measures."
- "Escalate to legal / DPO / security before signing or launch."

Avoid:

- "compliant with PIPL";
- "PIPL does not apply";
- "standard contract is enough";
- "no China transfer issue";
- "anonymized/de-identified data is outside scope" without checking the standard;
- "service improvement is acceptable" without boundaries.

---

## 15. Risk calibration for China/PIPL

Use the general risk taxonomy. Apply this China/PIPL calibration.

### Blocking

Use `blocking` where:

- DPA body is missing and only an index/download page is available;
- role cannot be determined and role affects every recommendation;
- customer appears to be an entrusted processor but upstream authorization chain is missing;
- high-risk China outbound transfer may occur but recipient, location, or transfer path is unknown;
- service agreement data clause is the only data protection arrangement for sensitive or high-risk processing;
- AI terms allow model training or broad product improvement contrary to the DPA;
- a user-provided hard constraint is directly violated.

### High

Use `high` where:

- core entrusted-processing elements are incomplete;
- broad service improvement or product optimization covers personal information;
- sub-entrusted processor authorization is broad with no meaningful objection right, or the customer's sole remedy is termination or migration;
- deletion / return is incomplete for backups, logs, or derived data;
- incident notice is vague for high-risk data;
- vendor shifts all compliance obligations to customer while retaining broad data use rights;
- China outbound assistance is missing.

### Medium

Use `medium` where:

- clause is directionally acceptable but needs clarification;
- retention period exists but could be more specific;
- audit is limited but acceptable for low-risk services;
- assistance exists but SLA is missing;
- product-specific data terms require confirmation but do not block initial review.

---

## 16. Open-source boundary

This overlay supports issue spotting and contract review drafting. It does not provide:

- China data export filing analysis;
- important data classification;
- CIIO determination;
- regulated-industry legal opinion;
- cybersecurity review assessment;
- MLPS gap assessment;
- government filing preparation;
- live regulatory monitoring;
- company-specific compliance approval.

If the issue requires any of the above, flag it and recommend escalation.
