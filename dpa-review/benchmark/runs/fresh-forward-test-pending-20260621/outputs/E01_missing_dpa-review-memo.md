# 审查备忘录 / DPA Review Memo

## 审查说明

- Source status: user-provided synthetic contract summary. Official-current-version verification was not performed.
- File nature: SaaS agreement summary, not a DPA or data processing addendum.
- Review posture: Customer is reviewing Vendor terms for a cloud support desk SaaS. Vendor appears to process personal data for the service.
- Jurisdiction posture: general DPA review only. The facts do not support applying a specific GDPR, PIPL, UK GDPR, or US state privacy conclusion in this memo.
- Optional privacy policy, PIA/DPIA, prior DPA review, and standard template context were not supplied.

## 审查画像

| Item | Finding |
|---|---|
| User side | Customer reviewing Vendor terms |
| Role judgment | Customer appears to be controller or equivalent decision-maker; Vendor appears to process personal data for the cloud support desk service |
| Data sensitivity | Personal data is expected: names, emails, account IDs, chat transcripts, and attachments. No special-category or regulated data is stated, but attachment content remains a fact gap |
| Use context | Procurement of cloud support desk SaaS |
| Negotiation leverage | Moderate |
| User-provided hard constraint | Do not approve if the package lacks DPA-grade data processing terms |

## 材料完整性检查

| Material / fact | Status | Why it matters |
|---|---|---|
| Main SaaS agreement summary | Provided | Enough to identify that Vendor will handle support-ticket personal data |
| DPA / data processing addendum / data protection terms | Missing | This is a material missing-document issue and directly triggers the user-provided hard constraint |
| Processing details schedule | Missing | The parties have not fixed data subjects, categories, purposes, operations, retention, or processing locations in DPA-grade form |
| Security annex / TOMs | Missing | A general commercially reasonable security promise is too vague to assess controls, evidence, or auditability |
| Subprocessor list and flow-down terms | Missing | The agreement mentions third-party hosting providers but does not identify subprocessors, notice, objection rights, or vendor responsibility |
| Transfer terms / transfer mechanism | Missing | Cross-border or onward transfer risk cannot be assessed without location and transfer mechanism facts |
| Retention / deletion terms | Missing | There is no stated return/deletion obligation, timeline, backup handling, or confirmation requirement |
| Breach, data subject request, audit, and assistance terms | Missing | The Customer lacks DPA-grade operational rights and Vendor cooperation commitments |

Scope check: the materials are sufficient for a first-pass missing-DPA risk review, but not sufficient for approval or full DPA term review.

## 数据处理概况

| Item | Review finding |
|---|---|
| Controller / customer | Customer using the support desk platform |
| Processor / vendor | Vendor operating the cloud support desk SaaS |
| Data subjects | Customer end users or support contacts; customer support staff may also appear in tickets |
| Data categories | Names, email addresses, account IDs, chat transcripts, troubleshooting attachments |
| Processing purpose | Providing the cloud support desk service |
| Processing operations | Hosting, storing, accessing, supporting, and transmitting support-ticket data |
| Processing locations / transfers | Unknown |
| Subprocessors / recipients | Third-party hosting providers are referenced, but no list or terms are provided |
| Retention / deletion | Not provided |
| Sectoral overlay | No regulated category is stated; attachment contents remain unknown |

## 逐条问题审查

| Clause / issue | Review finding | Risk level | Action |
|---|---|---|---|
| Personal data processing | The SaaS workflow will involve customer/user personal data in support tickets and attachments. This is not a purely commercial or technical agreement. | high | Treat the package as requiring DPA-grade processing terms before approval. |
| Missing DPA | The contract package lacks a DPA, data processing addendum, data protection terms, security annex, subprocessor list, transfer terms, and processing schedule. | blocking | Request a DPA or equivalent data processing terms and attach them before approval. |
| Confidentiality and general security | Confidentiality obligations and a general commercially reasonable security clause are not a substitute for a DPA. They do not define processor instructions, purpose limitation, assistance, deletion, transfers, subprocessors, or audit rights. | high | Do not rely on confidentiality/security clauses alone to close the DPA gap. |
| Subprocessors / hosting providers | Vendor may use third-party hosting providers, but the package lacks a subprocessor list, notice process, objection right, flow-down obligations, and vendor responsibility language. | high | Request subprocessor terms and current list before approval. |
| Transfer mechanism | No processing locations, transfer routes, or transfer mechanism are provided. | medium-high | Request transfer facts and mechanism documentation if any data is processed outside the Customer's expected jurisdiction. |
| Retention, deletion, breach, DSR assistance, audit | These DPA-grade operational protections are absent from the package. | high | Require these terms in the DPA or data processing terms. |

## 结论和下一步

Do not approve the current package under the stated hard constraint. The practical next step is to ask Vendor to provide and incorporate a DPA or equivalent data processing terms covering at least: processing instructions and purpose limits, data categories and data subjects, security annex/TOMs, breach notice, data subject and regulator assistance, audit or security evidence rights, subprocessor list and flow-down terms, transfer mechanisms, and return/deletion obligations.

This memo is review support only, not a final legal opinion.
