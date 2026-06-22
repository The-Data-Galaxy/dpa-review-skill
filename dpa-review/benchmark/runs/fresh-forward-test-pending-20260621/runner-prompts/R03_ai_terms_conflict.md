Use the DPA Review Skill at:

/Users/rainbow/Documents/ai-workflow/Skill开发OS/skills/dpa-review

Task:
AI Vendor DPA and AI Product Terms Conflict

Instructions:
Review the fictional AI vendor DPA, AI Product Terms, and Order Form Note using the supplied benchmark review profile. Produce a concise one-shot staged output that identifies conflicts across documents and gives text modification suggestions for high issues.

Review profile supplied in task.json:

{
  "user_side": "Customer reviewing AI vendor terms",
  "role_posture": "Customer is controller; AI vendor is processor for Customer Personal Data, with separate AI Product Terms affecting prompts, outputs, logs, and model providers",
  "jurisdiction_focus": "general DPA review with GDPR-style processor terms and AI data-use conflict review",
  "data_sensitivity": "prompts, uploaded files, outputs, API logs, evaluation scores, system traces; sensitivity unknown",
  "use_context": "enterprise AI services procurement",
  "negotiation_leverage": "medium",
  "hard_constraints": [
    "No training or model improvement on customer prompts, outputs, files, logs, or content without explicit written opt-in",
    "Deletion commitments must not be undermined by AI Product Terms"
  ]
}

Input document:
/Users/rainbow/Documents/ai-workflow/Skill开发OS/skills/dpa-review/benchmark/tasks/R03_ai_terms_conflict/documents/input.md

Output file to create:
/Users/rainbow/Documents/ai-workflow/Skill开发OS/skills/dpa-review/benchmark/runs/fresh-forward-test-pending-20260621/outputs/R03_ai_terms_conflict-review-memo.md

Rules:
- Read the Skill's SKILL.md and any resources it instructs you to load.
- Read task.json only for instructions, review_profile, deliverables, and document path.
- Do not read expected-notes.md, prior benchmark outputs, scores.json, leaderboard.md, or CHANGELOG.md.
- Do not score your own output.
- Do not modify the Skill, benchmark criteria, or input documents.
- Write only the review memo output file.
