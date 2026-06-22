# Optional Privacy Context Check

DPA Review is not a full privacy suite. These inputs are optional enhancers, not prerequisites.

## Optional Inputs

| Input | Use if supplied | Do not do |
|---|---|---|
| Privacy policy / public commitments | Run consistency check against DPA purposes, sharing, subprocessors, retention, sale/share, AI/product improvement. | Do not require it for ordinary DPA review. |
| Prior use-case triage | Carry risk rating/conditions as a floor or explain departure. | Do not generate a new triage unless asked. |
| Prior PIA/DPIA | Check whether DPA implements PIA mitigations for vendor, transfers, retention, security, subprocessors. | Do not generate a PIA unless asked. |
| Prior DPA review | Reconcile differences and avoid silent contradiction. | Do not search unrelated matters by default. |
| Standard DPA template | Use as playbook evidence and compare counterparty paper. | Do not draft a full new DPA unless asked. |

## Output Rule

If optional context is absent, say:

```text
No privacy policy, PIA, prior triage, or prior DPA review was supplied. This is a DPA-document review only; consistency with public policy and prior privacy approvals was not checked.
```
