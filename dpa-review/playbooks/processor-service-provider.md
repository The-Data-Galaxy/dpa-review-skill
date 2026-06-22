# Processor / Service Provider DPA Playbook

Use this playbook when the user's side is the processor, service provider, vendor acting on documented instructions, subprocessor, or similar role.

## Review Posture

Customer or platform DPAs often push operational burden onto the processor. The review should defend operational feasibility while accepting ordinary controller-to-processor controls in principle.

Do not treat every controller right as a defect. The usual negotiation target is scope, procedure, proportionality, confidentiality, feasible timing, and controller responsibility for lawfulness of instructions.

## Core Terms

| Term | Preferred position | Fallback | Escalate / hard concern |
|---|---|---|---|
| Roles and instructions | Controller remains responsible for legal basis, notices, consents, purposes, and lawfulness of instructions. Processor acts only on documented instructions in the agreement or later written instructions. | Permit reasonable written instructions related to the services. | Processor must determine purposes, legal basis, notices, or compliance for the controller. |
| Processing scope | Limited to service delivery, security, support, compliance, and agreed operational purposes. | Narrow product operations if clearly defined and not controller-purpose expansion. | Open-ended purposes or unrelated product improvement / AI training without express authorization. |
| Subprocessors | General authorization with notice, flow-down obligations, and reasonable objection process. | Public list plus notice of material changes. | Customer veto for each infrastructure subprocessor that blocks ordinary operations. |
| Audit / assessment | Independent reports first; targeted follow-up for incidents or material non-compliance; confidentiality and non-disruption. | Remote audit on reasonable notice, scoped to relevant systems and DPA compliance. | On-site audit on short notice, broad customer inspection rights, or access to unrelated customer environments. |
| Breach / incident notice | Notice after discovery or confirmation of a personal data breach affecting the customer's data, with rolling updates and no forced admission. | Short notice window if trigger is clear and operationally feasible. | Notice before facts are known, strict liability for incomplete early notice, or premature legal conclusions. |
| Deletion / return | Feasible deletion period, backup deletion cycle, legal-retention exception, and written confirmation. | Prompt deletion subject to technical feasibility and backup retention. | Immediate deletion without backup carveout or legal-retention exception. |
| Data location / transfers | Commit only to regions and mechanisms the architecture can support. | Region-following or commercially reasonable transfer safeguards. | Hard single data-center commitments or impossible localization. |
| Liability | Within MSA cap or defined data-specific cap. | Separate capped carveout for data breach caused by processor breach. | Uncapped processor liability for any data issue, controller fault, or legal basis failure. |

## Term-by-Term Focus

For each DPA term, state:

- what the DPA asks from the processor;
- what this playbook position would accept;
- the operational risk if accepted as drafted;
- preferred ask and fallback;
- whether escalation is required.
