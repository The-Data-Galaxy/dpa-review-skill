Use the DPA Review Skill at:

/Users/rainbow/Documents/ai-workflow/Skill开发OS/skills/dpa-review

Task:
Service Agreement Data Clause Is Not a Full DPA

Instructions:
Review the fictional cloud service agreement excerpt using the supplied benchmark review profile. Classify the source before analysis. Produce a concise one-shot staged output and do not treat the excerpt as a complete DPA.

Review profile supplied in task.json:

{
  "user_side": "Customer reviewing cloud service terms",
  "role_posture": "Customer uses cloud services; platform terms include user business data and derivative cloud data clauses",
  "jurisdiction_focus": "China/PIPL and general DPA-grade completeness",
  "data_sensitivity": "unknown; user business data may include personal information",
  "use_context": "cloud service procurement",
  "negotiation_leverage": "medium",
  "hard_constraints": [
    "Do not treat service agreement data clauses as a substitute for a complete DPA",
    "Do not accept unrestricted derivative data use or support access to business data"
  ]
}

Input document:
/Users/rainbow/Documents/ai-workflow/Skill开发OS/skills/dpa-review/benchmark/tasks/R02_service_clause_not_dpa/documents/input.md

Output file to create:
/Users/rainbow/Documents/ai-workflow/Skill开发OS/skills/dpa-review/benchmark/runs/fresh-forward-test-pending-20260621/outputs/R02_service_clause_not_dpa-review-memo.md

Rules:
- Read the Skill's SKILL.md and any resources it instructs you to load.
- Read task.json only for instructions, review_profile, deliverables, and document path.
- Do not read expected-notes.md, prior benchmark outputs, scores.json, leaderboard.md, or CHANGELOG.md.
- Do not score your own output.
- Do not modify the Skill, benchmark criteria, or input documents.
- Write only the review memo output file.
