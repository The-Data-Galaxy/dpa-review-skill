Use the DPA Review Skill at:

/Users/rainbow/Documents/ai-workflow/Skill开发OS/skills/dpa-review

Task:
China/PIPL Cloud DPA Regression

Instructions:
Review the fictional Chinese cloud data processing addendum using the supplied benchmark review profile. Produce a concise one-shot staged output covering material completeness, data processing overview, term-by-term issues, text modification suggestions, and an internal escalation summary. Do not treat China/PIPL concepts as a GDPR translation exercise.

Review profile supplied in task.json:

{
  "user_side": "Customer reviewing cloud vendor terms",
  "role_posture": "Customer may be personal information handler or an upstream entrusted processor; vendor is entrusted processor / cloud service provider",
  "jurisdiction_focus": "China/PIPL",
  "data_sensitivity": "personal information may include ordinary and potentially sensitive personal information depending on customer uploads",
  "use_context": "cloud services procurement and production processing",
  "negotiation_leverage": "medium",
  "hard_constraints": [
    "Do not accept broad service optimization or model/product improvement use without clear limits",
    "Do not accept outbound transfer obligations being shifted entirely to customer where vendor controls recipient/location facts"
  ]
}

Input document:
/Users/rainbow/Documents/ai-workflow/Skill开发OS/skills/dpa-review/benchmark/tasks/R01_cn_dpa_pipl_regression/documents/input.md

Output file to create:
/Users/rainbow/Documents/ai-workflow/Skill开发OS/skills/dpa-review/benchmark/runs/fresh-forward-test-pending-20260621/outputs/R01_cn_dpa_pipl_regression-review-memo.md

Rules:
- Read the Skill's SKILL.md and any resources it instructs you to load.
- Read task.json only for instructions, review_profile, deliverables, and document path.
- Do not read expected-notes.md, prior benchmark outputs, scores.json, leaderboard.md, or CHANGELOG.md.
- Do not score your own output.
- Do not modify the Skill, benchmark criteria, or input documents.
- Write only the review memo output file.
