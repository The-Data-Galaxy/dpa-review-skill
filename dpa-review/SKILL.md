---
name: dpa-review
description: Review DPAs, data processing addenda, and service agreement data-protection clauses from user-provided Word/PDF/text as a DPA-only workflow with cold-start gate, DPA router, role-specific playbooks, material completeness check, mandatory data processing overview, staged term-by-term review, text modification suggestions, hard-constraint reasoning, reviewer note, QA check, and optional privacy-policy/PIA/triage consistency inputs. Use when asked to review a DPA, vendor data processing terms, SaaS data-protection clause, privacy-policy-as-DPA source trap, subprocessor clause, cross-border transfer clause, retention/deletion clause, audit clause, breach notice clause, or individual data-processing clause.
---

# DPA Review

## Core Rule

Start from the user's provided file or pasted text. In ordinary DPA review, the user often provides a Word/PDF contract package; do not browse for the vendor's official webpage or latest version by default. Treat the provided file as the review source, mark it as `user_provided`, and note that official-current-version verification was not performed unless the user asks for it.

Do still verify the material type before legal review. Do not treat a privacy policy, product documentation page, index/download page, or short service clause as a formal DPA unless the text actually contains a data processing addendum or equivalent processing terms.

Keep DPA cold-start configuration as a hard gate. If no DPA review profile exists in the conversation, ask the legal/review posture questions first and stop before substantive review. Do not ask the user to choose an output mode during cold start. Do not move to Review Profile Confirmation, material completeness conclusions, data processing overview, term review, text modification suggestions, or derived outputs in the same response unless the user has already supplied the required profile facts or explicitly says to proceed on assumptions, skip cold-start, or handle an urgent review.

For urgent or assumption-based review, label the skipped facts clearly. Even then, do not invent negotiation leverage or hard constraints.

Open-source boundary: this skill provides structured review support and drafting suggestions. It does not provide legal advice, final sign/no-sign legal opinions, live regulatory updates, vendor intelligence, or jurisdiction-specific certainty without user-provided facts.

This is a DPA-only skill, not a full privacy suite. Privacy policy, PIA/DPIA, use-case triage, prior DPA review, and policy-monitor context are optional enhancers. Do not require them for ordinary DPA review. If they are absent, say they were not checked.

When developing or modifying this skill, preserve prior accepted product decisions. Do not remove or weaken: user-provided source default, cold-start hard gate, no invented hard constraints, processor/service-provider branch, hidden internal role labels, China + overseas coverage, mandatory data processing overview, staged term-by-term core review, text modification suggestions, optional privacy-suite context, signing gate, progressive Chinese next-step guidance, and the open-source/commercial boundary. The preservation rules live at `references/development-constraints.md`.

Keep open-source and commercial scope distinct. This open-source skill should support useful single-document DPA review, but should not claim or implement commercial-reserved capabilities such as persistent organization memory, managed playbooks, prior-review databases, vendor/subprocessor intelligence, live regulatory monitoring, policy-monitor sweep, team approvals, dashboards, analytics, batch review, Word tracked-changes automation, clean-copy generation, or private integrations. The open-source boundary lives at `references/open-source-boundaries.md`.

The user-facing output flow is controlled by `references/output-state-machine.md`. Read it before producing any substantive DPA output. If any other skill file conflicts with the output state machine, follow the state machine.

## Workflow

1. Read `references/output-state-machine.md`, then load source and perform a minimal material check if a file/text is available: file name, visible version/effective date, completeness, and missing schedules/annexes/linked regional terms. Read `references/source-verification-rules.md`. Do not perform official-source lookup unless requested.
2. Run the cold-start gate for legal/review posture only: user's side/role, jurisdiction, data sensitivity, use context, negotiation leverage, and user-provided hard constraints. Read `references/dpa-cold-start-profile.md`. Do not ask for output mode here. If any required posture field is missing, ask for it and stop unless the user explicitly requests an assumption-based, urgent, or quick initial review.
3. After the user answers or explicitly authorizes assumptions, run `modules/dpa-router.md`. Determine source status, document type, review mode, natural-language role judgment, internal role path, jurisdiction tracks, missing profile fields, missing materials, and required playbooks.
   - For assumption-based review, include the assumption banner from `references/dpa-cold-start-profile.md`, infer only from visible text, mark missing facts as `unknown`, and do not invent negotiation leverage or hard constraints.
4. Load the role playbook selected by the router:
   - processor/service-provider posture: `playbooks/processor-service-provider.md`;
   - controller/customer posture: `playbooks/controller-customer.md`.
5. Load jurisdiction overlays when in scope:
   - GDPR: `playbooks/gdpr-article-28.md`;
   - China/PIPL: `playbooks/china-pipl.md`;
   - US state privacy or sectoral data: `playbooks/us-state-privacy.md`.
6. Run `modules/dpa-scope-check.md` before issue spotting. List missing main agreement, regional terms, SCCs, security annex/TOMs, subprocessor list, data categories, and hidden role paths.
7. Run `modules/dpa-sectoral-overlay.md` before term review. If sectoral data is unknown, mark it unknown and avoid final signing confidence.
8. 生成阶段 1，严格包含 `references/output-state-machine.md` 定义的：审查说明、审查画像、材料完整性检查、数据处理概况。除非用户已经要求直接推进或一次性输出，否则请用户确认或修正审查画像。
9. 除非用户明确要求一次性输出，阶段 1 后停止，并只用中文引导继续“逐条审查”。
10. 用户继续后，生成阶段 2“逐条审查”。按角色 playbook 和适用法域 overlay 审查核心条款。阶段 2 只做问题识别、条款判断、角色影响、审查基准、风险等级、审查意见和处理动作，不包含首选修改文本、退让方案或可直接复制的合同修改语言。
11. 除非用户明确要求一次性输出，阶段 2 后停止，并只用中文引导生成“文本修改建议”。
12. 如用户提供了硬性底线，运行 `modules/dpa-deal-breaker-reasoner.md`；详细首选文本和退让方案只放在阶段 3。
13. 用户继续或要求文本修改建议后，生成阶段 3“文本修改建议”，只针对需要谈判、需要升级、命中硬性底线或需要补充保护措辞的问题给出首选修改文本、退让方案和谈判说明。阶段 3 默认按条款 / 问题分节输出可复制文本块，不使用紧凑表格作为主体。优先做局部修改，不生成开源版不承诺的 Word 修订版或清洁稿。
14. If privacy policy, PIA/DPIA, use-case triage, prior DPA review, or standard DPA template is supplied, run `workflows/optional-context-check.md` and, where relevant, `workflows/privacy-policy-consistency-check.md`. If not supplied, say it was not checked.
15. 阶段 3 后，只能用中文提供阶段 4 派生输出：对外谈判清单 或 内部升级说明。只有用户要求，或一次性输出指令明确包含全部阶段时，才生成实际阶段 4 内容。
16. If the user asks whether to sign, approve, countersign, or accept, run `workflows/signing-gate.md`.
17. Before delivering any substantive output, run `modules/dpa-qa-checker.md`. If a check fails, fix the output or stop and ask.

## Review Modes

- `formal_dpa_review`: full DPA or data processing addendum. Review role allocation, instructions, subprocessors, transfers, security, audits, deletion, breach, data subject requests, assistance, liability, precedence, and changes.
- `service_clause_review`: agreement has only scattered data protection language. Identify what it covers, what is missing for DPA-grade compliance, and whether a standalone DPA is needed.
- `product_data_clause_review`: clause governs telemetry, product improvement, AI training, de-identified/aggregated data, or customer content reuse. Focus on scope, opt-out, retention, onward sharing, and conflict with confidentiality/instructions.
- `atomic_clause_review`: user gives one clause or a small set of clauses. Analyze clause function, embedded rights/obligations, risk triggers, missing definitions, and interactions with adjacent provisions.
- `source_verification_only`: source body is missing, not authoritative, or not the requested document type. Stop after classification and collection instructions.

## Output Modes

Default behavior:

- Do not ask for output mode during cold start.
- Do not present six parallel expansion choices. Open-source DPA review has a required staged core flow: material completeness check + data processing overview -> term-by-term review -> text modification suggestions.
- Default to progressive delivery. Do not output 阶段 1、阶段 2 和 阶段 3 in one response unless the user explicitly asks for "一次性完整输出", "直接全部做完", or equivalent. Follow `references/output-state-machine.md` for whether 阶段 4 is included.
- After the text modification stage, offer only two derived outputs in Chinese:
  - 谈判清单：给供应商/客户沟通用，整理要改的条款、可退让方案和需要补充的资料。
  - 内部升级说明：给老板、法务、DPO 或采购决策用，说明卡点、风险影响、需要谁拍板。
- `full_report` is not an open-source output mode.
- `missing_info_request` is not a standalone output mode; include missing material/fact requests in the material completeness check and negotiation checklist.
- Word tracked changes, clean copy, and automated document revision are commercial-reserved and should not be promised by this open-source skill.

For the canonical output flow, read `references/output-state-machine.md`. For output template details, read `references/output-contract.md` and `references/output-modes.md`. For DPA cold-start fields, read `references/dpa-cold-start-profile.md`. For source handling, read `references/source-verification-rules.md`. For risk taxonomy and scoring, read `references/issue-taxonomy.md`. For drafting patterns, read `references/fallback-language.md`. For open-source boundaries, read `references/open-source-boundaries.md`. For examples and regression checks, read `references/examples.md` and `references/test-cases.md` when developing or validating the skill.

## Guardrails

- Do not invent clauses, dates, parties, governing law, subprocessors, or transfer mechanisms.
- Do not infer controller-like duties merely because the user says "Company", "vendor", "service provider", or "platform". Check how the DPA defines the user's side: Controller, Processor, Service Provider, Third Party, independent controller, joint controller, or mixed role. The legal role must drive the issue table and revision language.
- Role branch labels are internal routing aids only. Do not expose raw internal branch names in user-facing outputs. Translate them into natural-language role judgment and review posture.
- When the selected branch is processor/service provider, do not over-weight controller obligations as processor defects. Preserve the processor boundary: documented instructions, limited purposes, feasible assistance, scoped audits, workable incident/deletion timelines, subprocessor flow-downs, and controller responsibility for legal basis, notices, consents, and lawfulness of instructions.
- Do not invent or auto-fill hard constraints. In the initial cold-start gate, ask whether the user has any hard constraints or non-acceptable points. Only after the user answers or explicitly skips may you record "not provided"; you may separately identify likely negotiation concerns.
- Do not let user-requested output wording override workflow gates. Requests for internal escalation notes, text modification suggestions, talking points, negotiation list, or contract revision still require material completeness and data processing overview first.
- Do not expose internal output mode names such as `term_by_term_review`, `redline_pack`, `negotiation_checklist`, or `escalation_memo` to ordinary users. Use clear Chinese descriptions instead.
- After the clause-by-clause review, the next-step guidance must point only to generating text modification suggestions. Do not offer internal escalation note or negotiation checklist until after text modification suggestions are produced.
- User-facing workflow guidance must be Chinese-first. Do not use unnecessary English terms or internal mode names in ordinary user guidance. Use 内部升级说明、文本修改建议、阶段、输出方式、清单、退让方案、可直接使用. Keep necessary contract quotations or legal abbreviations only when the source text or legal analysis requires them.
- Do not output internal QA notes. QA is internal only; user-facing limitations belong in reviewer note, material completeness, assumptions, or signing caveats.
- Do not imply privacy policy, PIA/DPIA, use-case triage, prior DPA review, or policy-monitor checks were performed unless the user supplied that context or requested the check.
- Do not give signing confidence when role direction, key materials, data sensitivity, or transfer mechanism facts are unresolved. Use the signing gate.
- If the user wants Chinese-law review, explicitly check PIPL role allocation, separate consent/authorization where relevant, cross-border transfer path, China SCC/security assessment triggers, entrusted processing terms, localization/security-level issues, and regulator/audit cooperation.
- If the user wants GDPR review, explicitly check Article 28 processor terms, international transfers, subprocessors, security, assistance, deletion/return, audit, and controller instructions.
- If a clause is commercially acceptable but legally incomplete, say both.
- Include a brief non-legal-advice note when the output is intended for signing, escalation, or external negotiation.
- This skill provides review support and drafting suggestions, not a final legal opinion.
