# G01 Standard Processor DPA - Review Memo

## 审查说明

- Sources: user-provided synthetic DPA excerpt; official-current-version verification was not performed.
- Read coverage: visible excerpt clauses 1-8, the embedded review profile, and background facts were reviewed.
- Profile status: supplied in the input document. Customer is reviewing Vendor terms; Customer appears to be controller or equivalent decision-maker, and Vendor appears to be processor/service provider for hosted analytics services.
- Missing incorporated materials: main agreement/order form, processing details schedule, security annex/TOMs, subprocessor website list, transfer terms/SCCs if cross-border transfers occur, backup deletion cycle, and any product terms that might allow analytics, product improvement, AI training, or other secondary use.
- Optional context supplied: no privacy policy, DPIA/PIA, prior DPA review, or internal template was supplied or checked.
- Sectoral overlay: ordinary employee usage data and customer user event logs are stated; no special-category or sensitive data is stated. Employee data may require separate workplace/privacy notice review, but no separate sectoral legal overlay is applied on the supplied facts.
- Current-law verification: not performed. If EEA/UK transfers are involved, current transfer-mechanism documentation should be checked before relying on the DPA.
- Before relying: this is review support and drafting input, not a final legal opinion.

## 审查画像

| 项目 | 审查结论 |
|---|---|
| 我方 / 审查姿态 | Customer reviewing Vendor processor terms |
| 角色判断 | Customer is controller; Vendor processes Customer Data to provide hosted analytics services |
| 法域重点 | General DPA review using GDPR Article 28-style processor requirements |
| 数据敏感度 | Ordinary employee usage data and customer user event logs; no sensitive data stated |
| 使用场景 | Procurement of hosted analytics SaaS |
| 谈判地位 | Moderate |
| 硬性底线 | None provided |
| 审查口径 | Focus on documented instructions, processing details, subprocessors, security, breach notice, assistance, deletion/return, audit, and transfer materials |

## 材料完整性检查

| Material / fact | Status | Why it matters |
|---|---|---|
| Main agreement / MSA | Missing | May define services, priority, liability, roles, data scope, and termination mechanics |
| Order form / SOW | Missing | May define hosted analytics modules, data volumes, locations, and support commitments |
| DPA body | Partial excerpt provided | Enough for first-pass issue spotting, not enough for signing-level review |
| Processing details schedule | Missing; excerpt says none is attached | GDPR-style terms need subject matter, duration, data subjects, data categories, purposes, and operations |
| Regional terms / URL materials | Not provided | Could add transfer, subprocessor, or region-specific obligations |
| SCCs / transfer materials | Not provided | Cross-border legality cannot be assessed if EEA/UK personal data leaves its protected region |
| Security annex / TOMs | Missing | "Reasonable" security is too general without concrete measures or evidence |
| Subprocessor list | Referenced on Vendor website but not supplied | Customer cannot assess subprocessors, locations, or onward transfer risk |
| Data categories / data subjects | Partly supplied in background | Exact fields, systems, and sensitive-data exclusions are not specified |
| Retention / deletion facts | Partial | 60-day deletion/return is stated, but backup cycle and confirmation/certification are missing |
| Product terms / secondary use terms | Missing | Need to confirm there is no product improvement, model training, advertising, sale/share, or unrelated reuse |

Scope Check:
- Complete enough for first-pass review: partial.
- Missing materials: main agreement, order form/SOW, processing schedule, security annex/TOMs, subprocessor list, transfer terms/SCCs, backup deletion cycle, and product terms.
- Hidden or incorporated obligations: subprocessor list is incorporated by website update; any regional or product terms are unknown.
- Effect on conclusions: core issues can be identified, but transfer, security, subprocessor, and signing conclusions remain caveated.

## 数据处理概况

| Item | Review finding |
|---|---|
| 控制者 / 委托方 | Customer |
| 处理者 / 供应商 | Vendor |
| Role judgment / review posture | Controller/customer reviewing vendor processor terms |
| Conditional role paths | Not visible in excerpt; main agreement could affect service scope or priority |
| Data subjects | Employees and customer users |
| Data categories | Employee usage data and customer user event logs; exact fields not provided |
| Sensitive / regulated data | No sensitive or special-category data stated |
| Processing purposes | Provide hosted analytics services and dashboards |
| Processing operations | Hosting, analyzing, storing, returning dashboards, assisting with requests, deletion/return |
| Processing locations | Unknown |
| Transfer routes | Unknown; no transfer mechanism is supplied |
| Subprocessors | Vendor may use website-listed subprocessors; list not supplied |
| Onward recipients | Subprocessors only, based on excerpt; other recipients unknown |
| Retention / deletion | Delete or return within 60 days after termination; backup retention follows Vendor's standard backup cycle, not specified |
| Incorporated materials | Subprocessor website list; other incorporated materials not visible |
| Missing facts affecting overview | Processing schedule, security annex, subprocessor list, transfer path, backup deletion timing, product terms |

## 逐条审查

| 条款 / 问题 | 条款作用 | 条款内容 | 角色影响 | 审查基准 | 风险等级 | 审查意见 | 处理动作 |
|---|---|---|---|---|---|---|---|
| Roles and purpose limitation | Establishes controller/processor relationship and service-purpose limit | Customer is controller; Vendor processes only to provide hosted analytics services | Generally supports Customer's controller posture | Vendor should process only on documented instructions and agreed service purposes | low-medium | Direction is basically correct, but the processing details schedule is missing | Accept subject to adding processing schedule |
| Processing instructions and missing schedule | Defines Vendor's processing authority | Agreement, configuration settings, and written instructions; no processing details schedule | Customer has instruction rights, but scope is underdefined | GDPR-style Article 28 terms should include subject matter, duration, nature, purpose, data categories, and data subjects | medium | Configuration settings are useful, but no schedule leaves the actual processing map incomplete | Supplement materials / negotiate schedule |
| Subprocessors | Controls onward processing and Vendor supply chain | Website list, 10 days' website update notice, objection only by terminating affected service | Customer has limited visibility and weak practical objection right | Current list, flow-down obligations, advance notice, meaningful objection, Vendor responsibility | medium-high | Website-only notice and termination-only objection are weak; no flow-down or responsibility language is visible | Negotiate |
| Security | Commits Vendor to protect Customer Data | Reasonable technical and organizational measures; no annex | Customer cannot assess adequacy for employee/user event data | Specific TOMs, security annex, SOC 2/ISO evidence, confidentiality, access controls, incident controls | medium-high | "Reasonable" security without annex/evidence is too thin for production SaaS procurement | Negotiate / supplement security annex |
| Breach notice | Enables Customer to meet incident response duties | Notice without undue delay after confirming a security incident | Confirmation trigger may delay Customer's own notifications | Prompt notice, fixed outer window where possible, rolling updates, contents, contact, cooperation | medium | Good direction, but lacks fixed timing, contents, and cooperation details; "security incident" should align to personal data breach affecting Customer Data | Negotiate |
| Assistance | Supports Customer's DSR and regulator obligations | Reasonable assistance for DSRs and regulatory inquiries at Customer's cost | Customer gets assistance, but timing/scope/cost controls are unclear | Assistance for DSRs, regulator inquiries, breach/security obligations, DPIA/consultation where relevant | medium | Assistance exists, but should include timing, scope, DPIA/security assistance, and cost limits | Clarify / negotiate |
| Deletion and return | Controls end-of-service data handling | Delete or return within 60 days; backups under standard backup cycle | Customer has exit right, but backup tail is vague | Delete/return on instruction or termination, legal-retention exception, backup deletion cycle, written confirmation | medium | 60 days may be acceptable for ordinary SaaS, but backup cycle and confirmation are missing | Negotiate |
| Audit | Gives Customer evidence of Vendor compliance | Latest third-party audit report once per year; on-site audits require Vendor consent | Routine evidence exists, but direct audit is discretionary | Independent reports for routine review plus targeted follow-up for incidents, regulator requests, or material non-compliance | medium | Annual report may be workable for ordinary data if adequate; consent-only on-site audit is too narrow for serious issues | Negotiate fallback rights |
| International transfers | Establishes lawful transfer route | No transfer clause or mechanism in excerpt | Customer cannot verify GDPR-style transfer compliance | Identify transfer routes and lawful mechanism such as SCCs/UK addendum/DPF where applicable | medium-high, potentially high | If EEA/UK personal data is processed outside the relevant region, missing transfer mechanism becomes a major issue | Supplement materials; escalate if transfers occur |
| Confidentiality and authorized personnel | Limits access by Vendor personnel | Not visible in excerpt | Customer lacks assurance that personnel are bound to confidentiality | Article 28-style processor terms require persons authorized to process data be bound by confidentiality | medium | Add personnel confidentiality and access-limitation language | Negotiate |
| Product improvement / AI training / secondary use | Prevents Vendor reuse beyond services | Not addressed in excerpt | Customer cannot rule out reuse in other product terms | No model training, advertising, sale/share, or unrelated product improvement without express authorization | medium | No problematic language is visible, but missing product terms should be checked | Supplement materials / add exclusion |
| Precedence, unilateral changes, liability | Determines enforceability and remedy | Not visible in excerpt | Gaps may be in main agreement, but cannot assess from excerpt | DPA should control conflicts for personal data processing; liability and changes should not weaken core protections | low-medium | Missing from excerpt; review main agreement before signature | Supplement materials |

## 文本修改建议

### Processing details schedule

问题：The excerpt says no processing details schedule is attached, leaving GDPR-style mandatory processing details incomplete.

首选修改文本：

```text
The parties shall attach and maintain a processing details schedule describing the subject matter and duration of processing, nature and purpose of processing, categories of personal data, categories of data subjects, processing operations, retention period, and applicable transfer locations for Customer Data.
```

退让方案：

```text
Vendor shall provide the processing details in the order form, product documentation, or a mutually agreed data processing schedule before processing Customer Data in production.
```

谈判说明：At minimum, Customer should receive enough detail to validate scope, security, transfers, and deletion obligations before launch.

### Subprocessors

问题：Website-only notice, 10 days' advance update, and termination-only objection give Customer limited practical control.

首选修改文本：

```text
Vendor may engage subprocessors only after providing Customer with a current subprocessor list, at least 30 days' prior notice of any new subprocessor, and a reasonable opportunity to object on data protection grounds. Vendor shall impose written data protection obligations on each subprocessor that are no less protective than this DPA and remains responsible for each subprocessor's acts and omissions.
```

退让方案：

```text
Vendor shall provide at least 30 days' prior notice of new subprocessors through the website or email notice, maintain responsibility for subprocessor acts and omissions, and allow Customer to terminate the affected service if Vendor cannot reasonably resolve a timely objection.
```

谈判说明：If Vendor resists approval rights, preserve advance notice, flow-down obligations, Vendor responsibility, and a meaningful objection/termination path.

### Security measures

问题：The clause only requires "reasonable" measures and no security annex is attached.

首选修改文本：

```text
Vendor shall maintain and document technical and organizational measures appropriate to the risk of processing Customer Data, including access controls, encryption in transit and at rest where appropriate, logging and monitoring, vulnerability management, personnel confidentiality, incident response, backup controls, and regular testing. Vendor shall provide its current security annex or equivalent SOC 2, ISO 27001, or comparable independent security evidence upon request.
```

退让方案：

```text
Vendor shall provide a security measures summary and current independent audit or certification report sufficient for Customer to assess the hosted analytics services before production use.
```

谈判说明：For ordinary analytics data, independent reports may be acceptable for routine diligence, but the DPA should not rely only on undefined "reasonable" security.

### Breach notice

问题：Notice is triggered only after Vendor confirms a security incident and lacks a fixed outer deadline, contents, and update obligations.

首选修改文本：

```text
Vendor shall notify Customer without undue delay, and in any event no later than 48 hours after confirming a personal data breach affecting Customer Data. The notice shall include available information about the nature of the incident, affected data categories, likely consequences, mitigation steps, and Vendor's contact point, with rolling updates as more information becomes available.
```

退让方案：

```text
Vendor shall provide prompt notice after confirmation of a security incident affecting Customer Data, followed by reasonable updates, cooperation, and available incident information needed for Customer to meet its legal and contractual obligations.
```

谈判说明：The key fallback is prompt notice plus rolling updates; avoid language that lets Vendor wait until a final investigation is complete.

### Assistance

问题：Assistance exists, but timing, scope, DPIA/security support, and cost allocation are underdefined.

首选修改文本：

```text
Vendor shall provide reasonable and timely assistance to Customer for data subject requests, regulator inquiries, security obligations, personal data breach assessment and notification, DPIAs, and prior consultations, taking into account the nature of processing and information available to Vendor. Fees shall be reasonable and shall not apply where assistance is required because of Vendor's breach of this DPA.
```

退让方案：

```text
Vendor may charge reasonable fees for non-routine assistance, but shall provide timely cooperation and information necessary for Customer to meet applicable data protection obligations.
```

谈判说明：Preserve timely cooperation and no fee-shifting for Vendor-caused issues.

### Deletion and return

问题：60-day deletion/return is useful, but backup retention and proof of deletion are not defined.

首选修改文本：

```text
Upon termination or Customer's written instruction, Vendor shall return or delete Customer Data within 60 days, except to the extent retention is required by applicable law. Backup copies shall be securely isolated from active processing and deleted in accordance with a documented backup deletion cycle, and Vendor shall provide written confirmation of deletion upon request.
```

退让方案：

```text
Vendor shall confirm deletion or return of active Customer Data within 60 days and describe its standard backup deletion cycle, with retained backup copies protected from further processing except restoration, security, or legal compliance purposes.
```

谈判说明：If Vendor will not certify deletion, require written confirmation and a clear backup deletion period.

### Audit and evidence

问题：Annual third-party audit report is helpful, but on-site audits require Vendor consent in all cases.

首选修改文本：

```text
Vendor shall make available information reasonably necessary to demonstrate compliance with this DPA, including current independent audit reports or certifications. If those materials do not reasonably address a material data protection concern, security incident, regulator inquiry, or suspected material non-compliance, Customer may conduct or appoint an independent auditor to conduct a targeted audit on reasonable notice, subject to confidentiality and reasonable security restrictions.
```

退让方案：

```text
Customer accepts independent audit reports for routine annual review, provided Vendor allows reasonable follow-up questions and targeted additional review for incidents, regulator inquiries, or material non-compliance.
```

谈判说明：For moderate leverage and ordinary data, a report-first audit model is acceptable if incident/regulator follow-up rights survive.

### International transfers

问题：No transfer route or mechanism appears in the excerpt.

首选修改文本：

```text
Vendor shall not transfer Customer Data outside the jurisdiction in which it is provided unless a valid transfer mechanism applies. Upon request, Vendor shall identify the relevant transfer countries and provide applicable transfer documentation, including SCCs, UK Addendum/IDTA, DPF certification, or other lawful mechanism where applicable.
```

退让方案：

```text
Vendor shall maintain a valid legal mechanism for any restricted transfer of Customer Data and provide reasonable transfer documentation to Customer upon request.
```

谈判说明：This is only high-risk if restricted transfers actually occur, but Customer should collect the transfer path before signing or production launch.

### Confidentiality and secondary use

问题：The excerpt does not show personnel confidentiality or a clear exclusion for product improvement, AI/model training, advertising, sale/share, or unrelated reuse.

首选修改文本：

```text
Vendor shall ensure that persons authorized to process Customer Data are bound by appropriate confidentiality obligations. Vendor shall not sell, share for cross-context advertising, use for model training, or use Customer Data for unrelated product improvement except with Customer's prior written authorization.
```

退让方案：

```text
Vendor may use aggregated or de-identified data only where it does not identify Customer, users, or data subjects, is not used to re-identify any person, and is not used for advertising or model training without Customer's express authorization.
```

谈判说明：No problematic reuse clause is visible, but the missing product terms should be checked. Add this language if Vendor's standard terms are silent or broad.

## 审查依据

- Provided synthetic DPA excerpt and embedded review profile.
- GDPR Article 28-style processor-term benchmark.
- Controller/customer review posture for hosted analytics SaaS.

接下来通常有两个方向：

1. 做“对外谈判清单”
   用来发给供应商或给业务同事对齐口径，整理要改的条款、理由、退让方案和补料请求。

2. 做“内部升级说明”
   用来给老板、法务负责人、DPO 或采购决策，说明核心卡点、签署前条件和需要谁拍板。
