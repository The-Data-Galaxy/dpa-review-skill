# Controller / Customer DPA Playbook

Use this playbook when the user's side is the controller, customer, principal, data exporter, or party hiring a vendor processor.

## Review Posture

Vendor DPAs can leave the controller without visibility, assistance, or enforceable safeguards. The review should protect the user's data, regulatory obligations, and customer commitments.

## Core Terms

| Term | Required position | Acceptable fallback | Escalate / hard concern |
|---|---|---|---|
| Roles and scope | Vendor processes personal data only for documented instructions and agreed service purposes. | Narrow service operations and legal compliance if defined. | Vendor may determine purposes or reuse data broadly. |
| Product improvement / AI training | No model training, advertising, sale/share, or unrelated product improvement without explicit authorization. | Aggregated/de-identified use with strong de-identification, no re-identification, and no customer/content identification. | Training or product improvement on customer personal data or content against user hard constraint. |
| Subprocessors | Current list, flow-down obligations, advance notice, and meaningful objection right. | Public list plus notice and termination right for unresolved objections. | No list, no notice, or vendor disclaims responsibility for subprocessors. |
| Security | Specific security annex or named evidence such as SOC 2, ISO 27001, security measures schedule, or equivalent. | High-level TOMs plus right to request evidence. | "Industry standard security" with no annex/evidence for sensitive or production data. |
| Breach notice | Without undue delay and within a fixed window aligned to applicable obligations. | Prompt notice with rolling updates and named contact channel. | No timing, no cooperation, or notice only after final determination. |
| Audit / reports | Audit right or independent report plus targeted follow-up for incidents/material issues. | SOC 2/ISO report for routine review, direct audit for incidents. | No audit, no report, no evidence right. |
| Transfers | Valid transfer mechanism for each corridor and documentation on request. | Commitment to maintain valid mechanism and provide documentation. | Missing transfer mechanism where cross-border transfer occurs. |
| Deletion / return | Return/delete on instruction or termination, with certification and backup cycle. | Written confirmation plus backup deletion schedule. | No deletion commitment or indefinite retention. |
| Assistance | Vendor assists with data subject requests, DPIAs/PIAs, regulator requests, and security incidents. | Reasonable assistance at cost if scope is clear. | No assistance or vendor can refuse assistance needed for legal compliance. |

## Term-by-Term Focus

For each DPA term, state:

- what protection the DPA gives the controller;
- whether it meets the required position;
- the regulatory/commercial consequence of the gap;
- preferred ask and fallback;
- whether escalation is required.
