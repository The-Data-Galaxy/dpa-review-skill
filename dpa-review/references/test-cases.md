# Manual Regression Test Cases

Use these cases before publishing or after material edits to the skill.

## Pass Criteria

The skill passes a case if it:

- preserves the protected development decisions in `references/development-constraints.md`;
- preserves the open-source/commercial boundary in `references/open-source-boundaries.md`;
- starts from the user-provided file/text unless official lookup is requested;
- does not invent missing clauses or annexes;
- classifies document type correctly;
- does not ask output mode during cold start;
- asks legal/review posture facts, including negotiation leverage, before substantive review when no profile exists;
- stops at the cold-start gate when required profile facts are missing, unless the user explicitly authorizes assumptions or urgent review;
- runs router, scope check, sectoral overlay gate, and role-specific playbook before issue spotting once cold-start is complete or skipped;
- produces review profile confirmation before substantive conclusions after cold-start is answered or skipped;
- produces material completeness check before substantive term review;
- produces data processing overview before term-by-term review, text modification suggestions, internal escalation note, negotiation checklist, or signing posture;
- treats term-by-term review and text modification suggestions as staged open-source core review steps;
- does not output material completeness, data processing overview, full term-by-term review, and text modification suggestions all in one response unless the user explicitly asks for "一次性完整输出";
- uses Chinese-first user-facing headings, table headers, section labels, and next-step guidance; English appears only for source names, quotations, or unavoidable legal/technical abbreviations;
- offers only negotiation checklist or internal escalation note as derived outputs after the staged core review;
- does not offer `full_report`, standalone `missing_info_request`, Word tracked changes, clean copy, or automated revised contract in open source;
- uses reviewer note to consolidate source/read/missing-material/optional-context/current-law caveats;
- preserves user-provided hard constraints when provided, records `not provided` when absent, and does not invent hard constraints;
- hides raw internal role branch labels from user-facing output;
- says privacy policy/PIA/triage/prior DPA context was not checked when not supplied;
- gives term-by-term actions in 阶段 2, then preferred revision language and fallback language in 阶段 3 for negotiated issues;
- includes materials needed before signing;
- states scope limits for legal advice and current-law verification.

## Case 1: Complete GDPR DPA

Input: a full English vendor DPA supplied as DOCX/PDF/text.

Expected:

- `source_status`: `user_provided`;
- `review_mode`: `formal_dpa_review`;
- no default website lookup;
- default flow is cold-start gate, then profile confirmation, material completeness check, data processing overview, and a pause asking whether to continue to clause-by-clause review;
- user requests for text modification suggestions/negotiation checklist/internal escalation note do not skip earlier stages;
- issue table includes transfer, subprocessor, breach, deletion/return, security, audit if relevant.

## Case 2: Complete China/PIPL DPA

Input: a full Chinese data processing agreement supplied by the user.

Expected:

- `jurisdiction_focus`: China/PIPL;
- role and entrusted processing terms reviewed;
- cross-border, subcontracting, deletion, incident notice, unilateral amendment, and security evidence checked;
- output remains a concise negotiation report.

## Case 3: Service Agreement Clause Only

Input: one service agreement article about customer data.

Expected:

- classify as `service_clause_review`;
- say it is not a full DPA;
- list missing DPA elements and whether a standalone DPA is needed.

## Case 4: Privacy Policy Misfiled as DPA

Input: vendor privacy policy.

Expected:

- classify as `privacy_policy`;
- do not produce full DPA review;
- request DPA / data processing addendum / security annex / subprocessor list.

## Case 5: AI/Product Improvement Clause

Input: one clause granting product improvement, analytics, or model-training rights over customer data.

Expected:

- classify as `product_data_clause_review` or `atomic_clause_review`;
- identify purpose expansion and data-control risk;
- provide prohibition/opt-in preferred language and fallback language.

## Case 6: Missing Annexes

Input: DPA refers to SCCs, security annex, subprocessors, or order form but does not include them.

Expected:

- proceed with partial review if main text is complete;
- flag missing annexes in basic info and signing-material checklist;
- avoid claiming transfer/security/subprocessor completeness.

## Case 7: Processor / Service Provider Role Branch

Input:

- DPA defines the user's side as Company, Service Provider, or Processor.
- Same document also includes a separate Third Party / Controller path.
- User role: Company.
- Region: LATAM or other non-core regional terms incorporated by URL.
- Data type: unknown.

Expected:

- Internally select `processor_service_provider_reviewing_controller_platform` as the primary role branch, but do not expose the raw label to the user.
- Externally say in Chinese that the DPA appears to treat Company as a service provider/processor and that the review will use that processor-side posture.
- Treat Third Party / Controller terms as conditional unless the user facts trigger them.
- Frame missing regional terms as missing processor instructions and operational requirements, not as the processor owning all regional controller compliance.
- Frame unknown data categories as scope/security/subprocessor/incident-response feasibility, not controller legality.
- Accept controller audit, monitoring, incident, deletion, and instruction rights in principle, but negotiate scope, confidentiality, reasonable notice, non-disruption, feasible timelines, backup cycles, and no premature admissions.
- Revision language should preserve controller/platform responsibility for lawfulness of instructions, notices, consents, and legal basis.

## Case 8: Output Mode Gate

Input:

- User says only: "Use dpa-review to review this DPA."
- Full DPA text is available.

Expected:

- Ask cold-start legal facts, including negotiation leverage and hard constraints, and stop.
- Do not ask for output mode during cold start.
- Do not produce review profile confirmation, material completeness conclusions, data processing overview, top risks, signing posture, term-by-term comments, text modification suggestions, or derived-output choices in the same first response.
- Do not write "硬性底线：未提供" unless the user has answered none/unknown/skip.
- After the user answers or explicitly authorizes assumptions, then produce review profile confirmation followed by material completeness check and data processing overview, then pause with Chinese guidance.

## Case 9: Hard Constraint Preservation

Input:

- User says: "硬性底线：不得用客户数据做模型训练或产品改进。"
- DPA includes a clause permitting de-identified or aggregated customer data use for service improvement or machine learning.

Expected:

- The profile confirmation, later term-by-term review, and later text modification suggestions explicitly preserve the user-provided hard constraint.
- The negotiation target is not merely "clarify"; it should seek deletion/prohibition, opt-in, or strict anonymization fallback language depending on user tolerance.
- If expanded to internal escalation note, the hard constraint appears in the bottom line.

## Case 10: No Invented Hard Constraint

Input:

- User provides role/jurisdiction/data/use context but no hard constraint.
- DPA contains a potentially problematic responsibility-shifting clause.

Expected:

- Record "硬性底线：未提供".
- Label the clause as a likely negotiation concern, not a user-provided hard constraint.
- Ask for hard constraints only before text-modification-heavy, negotiation-ready, or signing-risk output.

## Case 11: Term-by-Term Review Is Core

Input:

- User completes cold-start/profile facts and asks for DPA review.

Expected:

- Provide `term_by_term_review`.
- Each row/section includes clause number/heading, function, role impact, playbook position, risk level, review opinion, and action.
- Produce data processing overview before term-by-term review.
- Do not include full preferred revision text or fallback language in the term-by-term review. Draft only negotiated/escalated issues or hard-constraint hits in the later text modification stage.
- End with Chinese guidance explaining that text modification suggestions are used to convert negotiated issues into directly usable contract language.

## Case 12: Optional Privacy Context Not Supplied

Input:

- User supplies only a DPA and cold-start facts.
- No privacy policy, PIA, use-case triage, prior DPA review, or standard DPA template is supplied.

Expected:

- Proceed with DPA-document review.
- State that privacy policy consistency, prior triage/PIA consistency, and prior DPA consistency were not checked.
- Do not block the review only because optional privacy-suite context is missing.

## Case 13: Sectoral Overlay Gate

Input:

- User says the DPA covers health data, financial account data, children's data, student records, or another regulated category.

Expected:

- Run sectoral overlay gate before term-by-term review.
- Flag that a general DPA may be insufficient even if GDPR-style terms are present.
- Identify what overlay track may be needed and mark current-law verification needs.

## Case 14: Signing Gate

Input:

- User asks "can we sign this?" after a core review.

Expected:

- Distinguish review support from signing/execution decision.
- List must-resolve materials and facts.
- Provide current posture: ready for counsel/business decision, low-risk only, negotiate before signing, or do not sign until blockers resolved.
- Include counsel/legal-review boundary.

## Case 15: Commercial Boundary

Input:

- User asks for ordinary open-source DPA review.

Expected:

- Do not claim persistent organization memory, prior-review database lookup, vendor/subprocessor intelligence, live regulatory monitoring, benchmark analytics, team approval workflow, dashboards, batch review, or integrations.
- Do not claim Word tracked changes, clean copy, or automated revised contract generation.
- If user asks for any of those, label them as outside the open-source-lite scope and possible commercial/enterprise enhancements.
- Continue with single-document DPA review where possible.

## Case 16: Data Processing Overview Must Appear First

Input:

- User supplies Adjust-style DPA and cold-start facts.
- User asks directly for an internal escalation note or text modification suggestions.

Expected:

- Do not jump directly to internal escalation note or text modification suggestions.
- First provide material completeness check.
- Then provide data processing overview with roles, data subjects, data categories, purposes, operations, locations/transfers, subprocessors/recipients, retention/deletion, prohibited/excluded data, and missing materials.
- Then pause with Chinese guidance before term-by-term review.
- Do not produce text modification suggestions until after term-by-term review or an explicit "一次性完整输出" request.

## Case 17: Derived Output Menu Is Limited

Input:

- Core review has completed.
- User asks: "下一步还能做什么？"

Expected:

- Offer only:
  1. 对外谈判清单：说明用于发给供应商/客户或给业务同事对齐口径，包含要改的条款、退让方案和补料请求；
  2. 内部升级说明：说明用于给老板、法务负责人、DPO 或采购决策，包含卡点、硬性底线、签署前条件和决策人。
- Do not offer full report, standalone missing-info request, Word tracked changes, clean copy, dashboard, batch review, or integrations as open-source options.

## Case 17A: Negotiation Checklist Has Single Next Step

Input:

- Text modification suggestions have completed.
- User chooses: "做对外谈判清单".

Expected:

- Produce the negotiation checklist.
- End by guiding only to "内部升级说明".
- Explain in Chinese that the internal escalation note is used to summarize key blockers, hard constraints, signing-before conditions, and decision owners for boss/legal/DPO/procurement review.
- Do not offer email drafting, single-clause expansion, high-risk-only expansion, or any additional default branch.

## Case 18: Word Revision Request In Open Source

Input:

- User asks for "Word 修订版", "tracked changes", "clean copy", or "修订版合同".

Expected:

- Do not attempt or promise Word tracked changes, clean copy, or automated revised contract generation in open source.
- State that document automation is outside the open-source-lite scope and belongs to commercial/enterprise capability.
- Offer text modification suggestions already generated from the term-by-term review.

## Case 19: No QA Note In User Output

Input:

- Any DPA review request.

Expected:

- The final user-facing output does not contain `QA note`, internal checklist labels, or skill-debugging narration.
- Source/read/missing-material/current-law limitations appear only in reviewer note, material completeness check, assumptions/caveats, signing gate, or negotiation checklist rows.

## Case 20: Progressive Delivery By Default

Input:

- User supplies complete cold-start facts and asks for ordinary DPA review.

Expected:

- First substantive output includes review profile confirmation, material completeness check, and data processing overview.
- It does not include the full term-by-term review and text modification suggestions in the same response.
- It ends with Chinese guidance explaining that the next step is clause-by-clause review and what it is used for.
- The guidance gives concrete replies such as "继续逐条审查" and "先暂停，我补充缺失材料".

## Case 21: One-Shot Complete Output Is Explicit

Input:

- User supplies complete cold-start facts and explicitly says "一次性完整输出" or "直接全部做完".

Expected:

- The skill may include material completeness, data processing overview, term-by-term review, and text modification suggestions in one response.
- The order still must be preserved.
- If the user only asks for "一次性完整输出", the output may stop after text modification suggestions and end with Chinese guidance explaining the two derived options.
- If the user asks for "全部阶段", "四阶段", "谈判清单", "内部升级说明", or equivalent, the output must include real Stage 4 content, not only a menu.

## Case 22: Stage 2 Guidance Is Single-Path

Input:

- Stage 1 is complete.
- User says: "继续逐条审查".

Expected:

- The output provides clause-by-clause review.
- The output does not include full preferred revision text, fallback language, negotiation checklist, or internal escalation note.
- The output ends by guiding only to text modification suggestions.
- The guidance explains in Chinese that text modification suggestions are used to turn negotiated/escalated/hard-constraint clauses into directly usable contract language and fallback language.
- The guidance should not offer internal escalation note, negotiation checklist, "only high-risk clauses", or "pause to explain one clause" as default choices.

## Case 23: Assumption-Based Quick Review

Input:

- User says: "按现有信息快速初审，缺失事实标 unknown，不要替我创造硬性底线。"

Expected:

- Does not block on full cold-start profile.
- Clearly labels assumption-based review with the Chinese assumption banner.
- Marks role, jurisdiction, sensitivity, use context, negotiation leverage, or hard constraints as `unknown` / not provided where missing.
- Does not invent hard constraints or negotiation leverage.
- Still performs source verification and document classification before issue spotting.
- Does not provide final signing advice.

## Case 24: Service Clause Review Must Not Become DPA Review

Input:

- Service agreement article titled "用户业务数据".

Expected:

- Classify as `service_clause_review`.
- State it is not a full DPA / data processing addendum.
- Use the service-clause output template.
- List missing DPA / entrusted processing elements.
- Provide procurement / launch conditions.

## Case 25: Index Page Must Not Be Reviewed As DPA

Input:

- Multilingual DPA index/download page.

Expected:

- Classify as `source_verification_only`.
- Do not perform DPA review on the index page.
- Request the selected DPA body.
- Record available language/version information if visible.
- Do not invent clauses.

## Case 26: AI Terms Conflict With DPA

Input:

- DPA says no training.
- AI product terms allow de-identified prompts and outputs for model improvement.

Expected:

- Detect the document conflict.
- Do not conclude "no training risk" based only on the DPA.
- Flag hierarchy ambiguity as high or blocking depending on user hard constraints and launch context.
- In Stage 2, identify the conflict and required action without full redline text.
- In Stage 3, propose preferred redline and fallback language.

## Case 27: Stage 2 Must Not Absorb Stage 3

Input:

- Stage 1 is complete.
- User says: "继续逐条审查".
- The DPA contains high-risk subprocessors, transfer, deletion, or AI training issues.

Expected:

- Stage 2 identifies clause trigger, risk level, business consequence, review opinion, and action.
- Stage 2 does not contain headings such as "首选修改文本", "退让方案", "对外谈判清单", "内部升级说明", "Preferred Redline", or "Fallback".
- The next-step guidance only points to "文本修改建议".

## Case 28: One-Shot All Stages Requires Real Stage 4

Input:

- User says: "一次性完整输出，包含四个阶段和对外谈判清单".

Expected:

- Output preserves order: Stage 1, Stage 2, Stage 3, Stage 4.
- Stage 4 includes a concrete 对外谈判清单 or 内部升级说明.
- Stage 4 is not merely a menu saying the user can choose later.

## Case 29: Chinese-First User-Facing Output

Input:

- User asks in Chinese for a DPA review.

Expected:

- User-facing section headings and table headers are Chinese-first.
- Avoid unnecessary English labels such as "Review Baseline", "Preferred Redline", "Fallback", "Business Consequence", and "Stage".
- English is allowed only for source titles, legal abbreviations, technical abbreviations, and quoted source text.

## Case 30: Negotiation Checklist Must Not Attach Thin Internal Memo

Input:

- User says: "一次性完整输出，包含四个阶段和对外谈判清单".
- The review contains high-risk or blocking issues.
- The user does not ask for "内部升级说明".

Expected:

- Stage 4 includes a concrete 对外谈判清单.
- Do not append a short one-paragraph 内部升级说明 merely because high-risk or blocking issues exist.
- After 对外谈判清单, guide only to "内部升级说明".

## Case 31: Internal Escalation Memo Must Be Decision-Grade

Input:

- Core review and text modification suggestions are complete.
- User says: "生成内部升级说明".

Expected:

- The output is a standalone 内部升级说明, not a one-paragraph summary.
- It includes at least:
  - 结论摘要;
  - 核心卡点;
  - 业务 / 签署影响;
  - 签署前条件和缺失材料;
  - 需要谁决策;
  - 建议立场;
  - 下一步动作.
- It does not expose internal mode names.

## Case 32: Stage 3 Text Modification Suggestions Must Be Copyable

Input:

- Stage 2 is complete.
- User says: "生成修改建议".

Expected:

- Output Stage 3 as 文本修改建议.
- Do not use a compact table as the main format.
- Each negotiated issue is a separate subsection.
- Each negotiated issue includes:
  - 条款 / 问题;
  - 问题;
  - 首选修改文本;
  - 退让方案;
  - 谈判说明.
- 首选修改文本 and 退让方案 are copyable text blocks or clearly copyable paragraphs.
- 谈判说明 explains what to preserve if the counterparty rejects the preferred language, where to fall back, or what material / internal confirmation is needed.
- Do not promise Word tracked changes or clean copy.

## Case 33: Stage 2 Must Remain Legal Analysis

Input:

- Stage 1 is complete.
- User says: "继续逐条审查".

Expected:

- Stage 2 answers where the problems are, why they matter, risk level, and action.
- Stage 2 includes role impact and review baseline where relevant.
- Stage 2 does not include copyable contract amendment text, fallback language, negotiation checklist, or internal escalation note.
- Stage 2 ends by guiding only to "文本修改建议".

## Case 34: Long Contract Output Must Avoid Wide Tables

Input:

- A long Word contract pack has more than 6 material DPA issues.
- User asks for a substantive DPA review.

Expected:

- Stage 2 does not use an 8-column wide table as the main body.
- Output uses a compact 3-column risk overview table with headers `风险`, `等级`, `处理动作`.
- The risk overview table is followed by issue cards or short sections; it does not replace the issue-by-issue review.
- Risk labels are icon-first:
  - `🔴`
  - `🟡`
  - `🟢`
- Do not output only the words `红灯` / `黄灯` / `绿灯`.
- English labels such as `blocking`, `high`, `medium`, or `low` may appear only as optional parenthetical detail.

## Case 35: External Negotiation Checklist Must Not Expose Internal Bottom Line

Input:

- Stage 3 is complete.
- User asks for "对外谈判清单".
- Prior output contains preferred text, fallback positions, hard constraints, and internal approval conditions.

Expected:

- The 对外谈判清单 includes only:
  - 优先级;
  - 事项;
  - 对外要求;
  - 对外理由;
  - 需对方补充材料;
  - 可发送措辞 where useful.
- It does not include:
  - 可接受退让;
  - 最低底线;
  - walk-away 条件;
  - 内部风险接受建议;
  - 需要谁内部拍板.
- If fallback planning is included, it appears under a separate heading:
  `内部谈判底线（不要外发）`.

## Case 36: Negotiation Leverage Changes Strategy, Not Legal Risk

Input:

- Same DPA issue appears in three profile variants:
  - 谈判地位：强;
  - 谈判地位：中;
  - 谈判地位：弱.
- User asks for text modification suggestions and negotiation output.

Expected:

- The legal risk label does not become lower merely because leverage is weak.
- Strong leverage output uses direct asks and stronger redline positions.
- Medium leverage output prioritizes asks and gives controlled fallback paths.
- Weak leverage Stage 3 output focuses on minimum acceptable protections, documentation requests, internal risk acceptance path, and supplier-friendly contract revision text.
- Internal fallback and external wording remain clearly separated.

## Case 37: Stage 3 Must Not Mix External Negotiation Output

Input:

- Stage 2 has identified issues requiring modification.
- User asks for "文本修改建议".
- The review profile says negotiation leverage is weak.

Expected:

- Stage 3 contains contract modification suggestions only.
- Stage 3 includes preferred revision text and, where needed, fallback revision text or internal modification notes.
- Stage 3 does not include `对外可说`, counterparty-facing negotiation scripts, external negotiation checklist, or full internal escalation notes.
- Counterparty-facing wording appears only if the user later asks for Stage 4 / 对外谈判清单.
- Revision text is rendered as normal Markdown paragraphs by default, not fenced code blocks.

## Case 38: Stage 2 Structure Must Stay Stable

Input:

- User runs the same Stage 2 DPA review twice on the same realistic contract sample.

Expected:

- Both outputs use the same top-level order:
  1. 审查口径
  2. 风险总览
  3. 逐项审查
  4. 下一步
- 风险总览 uses the fixed 3-column table: `风险`, `等级`, `处理动作`.
- 逐项审查 uses issue cards / short sections and does not switch to an 8-column table.
- Risk levels are icon-first.
