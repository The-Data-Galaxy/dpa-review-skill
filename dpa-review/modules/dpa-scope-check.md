# DPA Scope Check

Run after routing and before issue spotting. The scope check identifies materials and hidden obligations that make the visible DPA incomplete.

## Checkpoints

| Check | Why it matters |
|---|---|
| Main agreement / MSA / order form missing | It may define roles, services, data categories, liability, priority, or third-party/controller path. |
| Regional terms by URL | They may override general terms and carry jurisdiction-specific duties. |
| SCCs / transfer addendum missing | Transfer legality may depend on the exact mechanism and module. |
| Security annex / TOMs missing | Security obligation may be too vague to assess. |
| Subprocessor list missing | Onward transfer and flow-down cannot be checked. |
| Data categories / data subjects missing | Security, sectoral overlay, transfer, and incident feasibility depend on these facts. |
| Unilateral update mechanics | Counterparty may change obligations after signature. |
| Role path hidden in another agreement | General DPA may say one role, while main agreement switches the user's side to third party/controller. |
| Privacy-policy-as-DPA trap | Public policy may describe external commitments but not processor/controller contract terms. |

## Output

Use this compact form:

```text
Scope Check:
- Complete enough for first-pass review: yes/no/partial
- Missing materials:
- Hidden or incorporated obligations:
- Effect on conclusions:
```

If a missing item could change a signing recommendation, say so before giving any signing-facing conclusion.
