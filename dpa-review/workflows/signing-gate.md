# Signing Gate

Use when the user asks whether to sign, approve, countersign, accept, or send execution instructions.

## Rule

Reviewing a DPA is analysis. Signing or instructing signature is a consequential legal act.

Before giving a signing-facing answer:

1. Confirm role/direction.
2. Confirm cold-start profile or authorized assumptions.
3. List unresolved blockers and missing materials.
   - Treat any `blocking` issue as a signing blocker until the required material, decision, or hierarchy is resolved.
4. State whether the answer is:
   - ready for counsel/business decision;
   - acceptable only for low-risk/testing;
   - negotiate before signing;
   - do not sign until blockers are resolved.
5. Include non-legal-advice / qualified counsel review note.

## Output

```text
Signing gate:
- Current posture:
- Blocking issues:
- Must resolve before signing:
- Can accept only if:
- Escalate to:
- Attorney/qualified counsel review:
```
