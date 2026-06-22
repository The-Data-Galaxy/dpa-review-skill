# 输出契约

本文件只提供开源 DPA 审查的输出模板细节。唯一流程真源是 `references/output-state-machine.md`；如本文件与状态机冲突，以状态机为准。

The default flow is staged: 冷启动提问 -> 路由、范围和行业数据检查 -> 审查画像确认 -> 阶段 1：材料完整性检查 + 数据处理概况 -> 阶段 2：逐条审查 -> 阶段 3：文本修改建议 -> 阶段 4：可选生成对外谈判清单或内部升级说明。

If profile facts are missing, the first response is the cold-start gate only. Do not ask for output mode during cold start.

If the user explicitly asks for an assumption-based, urgent, or quick initial review, include the assumption banner from `references/dpa-cold-start-profile.md`, mark missing profile facts as `unknown`, and continue only after source verification and document classification. Do not invent negotiation leverage or hard constraints. Do not use assumption-based review as final signing advice.

默认分阶段输出。除非用户明确要求“一次性完整输出”或类似表达，不要在一个回答里同时输出阶段 1、阶段 2 和阶段 3。一次性输出是否包含阶段 4，由 `references/output-state-machine.md` 控制。每个阶段结尾都用简短中文说明下一步的用途。

普通用户可见内容避免不必要英文和内部模式名。默认使用中文标题和中文表头。使用“内部升级说明”“文本修改建议”“硬性底线”“退让方案”“可直接使用”“阶段”。只有引用原文、说明来源文件名称，或使用 DPA、SCC、GDPR、PIPL、API、SOC 2、ISO 等必要缩写时，才保留英文。

## 1. 审查说明

Before the main review, include a compact 审查说明 based on `modules/dpa-reviewer-note.md`.

It should consolidate:

- source and read coverage;
- profile status;
- missing materials;
- optional context supplied or not checked;
- sectoral overlay;
- current-law verification status;
- before-relying conditions.

Do not output internal QA notes.

## 2. 审查画像确认

Confirm:

- user's side / review posture;
- natural-language role judgment;
- jurisdiction focus;
- data sensitivity posture;
- use context;
- negotiation leverage;
- user-provided hard constraints or pending/not provided after user confirmation;
- optional context supplied or not checked;
- role playbook/audit lens.

Do not expose raw internal role branch labels.

## 3. 材料完整性检查

Use a table:

| Material / fact | Status | Why it matters |
|---|---|---|

Required checks:

- main agreement / MSA;
- order form / SOW;
- DPA schedules or annexes;
- incorporated regional terms or URL materials;
- SCCs / transfer materials;
- security annex / TOMs;
- subprocessor list;
- data categories and data subjects;
- retention/deletion details;
- partner or onward-recipient paths.

State whether the review continues as:

- complete enough for core review;
- partial review with caveats;
- source not reviewable.

## 4. 数据处理概况

Use a two-column table:

| Item | Review finding |
|---|---|

Recommended rows:

- 控制者 / 委托方
- 处理者 / 供应商
- Role judgment / review posture
- Conditional role paths
- Data subjects
- Data categories
- Prohibited / excluded / sensitive data
- Processing purposes
- Processing operations
- Processing locations
- Transfer routes
- Subprocessors
- Onward recipients / third-party disclosure paths
- Retention / deletion
- Incorporated materials
- Missing materials affecting the overview

Use "未找到", "未提供", or "未知" rather than guessing.

After this section, stop unless the user explicitly asked for "一次性完整输出". End with Chinese guidance as normal Markdown text:

下一步建议先做“逐条审查”。
它的作用是：按数据处理协议的核心条款逐项判断哪些可以接受、哪些需要澄清、哪些需要谈判。

你可以回复：
1. 继续逐条审查
2. 先暂停，我补充缺失材料

## 4A. 原子条款审查输出

Use this when `review_mode = atomic_clause_review`.

Do not judge whether the full contract can be signed. Do not assume broader context or invent definitions not present in the clause set. Keep the output at clause-level issue spotting, drafting improvement, and missing-fact identification.

For each clause, identify:

- subject;
- object;
- action;
- condition;
- exception;
- timeframe;
- consequence;
- missing elements;
- risk level;
- short modification direction.

Preferred text and fallback language belong in 阶段 3 unless the user directly asks for clause rewrite. If a signing posture would depend on the rest of the contract, say that the clause-level review is not enough for a full signing decision and list the missing documents or facts.

## 5. 逐条审查

Use this fixed Stage 2 structure:

1. 审查口径：1-3 sentences on user side, role, jurisdiction focus, use context, negotiation leverage, and hard constraints.
2. 风险总览：a compact 3-column table with exactly these headers: `风险`, `等级`, `处理动作`.
3. 逐项审查：issue cards / short sections for the material issues in the overview.
4. 下一步：guide only to `文本修改建议`.

The Stage 2 overview table is useful and should normally be included. It must not replace the issue-by-issue review. Do not use an 8-column wide table as the main body.

User-facing table headers should be Chinese-first:

- 风险
- 等级
- 处理动作

Risk labels should be icon-first and easy to scan:

- `🔴 阻断`: must resolve before approval / signing / launch;
- `🔴 高风险`: likely requires negotiation or escalation;
- `🟡 需谈判` / `🟡 需澄清`: needs clarification, mitigation, negotiation, or accepted business/legal risk;
- `🟢 可接受`: acceptable or ordinary drafting point.

Use exact English risk labels such as `blocking`, `high`, `medium`, or `low` only as optional parenthetical detail when useful, not as the only visible label.

For long-form issue cards, use this readable pattern. Do not render the pattern as a code block in user output:

### 🔴 阻断｜[条款 / 问题]

条款内容：...
为什么重要：...
对我方影响：...
建议动作：...

Core terms normally include:

- roles and instructions;
- processing scope / purpose limitation;
- data categories and sensitive data;
- subprocessors;
- security measures;
- breach notification;
- data subject assistance;
- audit;
- deletion / return;
- international transfers;
- liability / indemnity where present;
- unilateral change;
- precedence and incorporated terms.

In 阶段 2, do not include detailed negotiation baselines, preferred redlines, fallback clauses, or full drafting language. Keep 阶段 2 to issue identification, clause-by-clause assessment, role impact, review baseline, risk level, review opinion, and action. Move detailed preferred text, fallback language, negotiation notes, if-not-accepted positions, and owner/escalation details to 阶段 3 文本修改建议.

Negotiation leverage rule:

- Do not reduce legal risk merely because leverage is weak.
- Strong leverage: recommend direct redlines, stronger commitments, and fewer concessions.
- Medium leverage: prioritize asks, provide preferred language, and identify reasonable fallback positions.
- Weak leverage: focus on must-have protections, documentation requests, risk acceptance path, and supplier-friendly revision requests. Counterparty-facing wording belongs in Stage 4, not Stage 3.

For any `blocking` issue, also use:

| 项目 | 内容 |
|---|---|
| Why blocking | ... |
| What is needed to unblock | ... |
| Can partial review continue | yes/no |
| Who must decide | legal / DPO / security / business owner / procurement |
| Recommended next step | ... |

After this section, stop unless the user explicitly asked for "一次性完整输出". End with Chinese guidance, rendered as normal Markdown text rather than a code block:

下一步建议做“文本修改建议”。
它的作用是：把刚才逐条审查中标记为“需要谈判 / 需要升级 / 命中硬性底线”的条款，转成可以直接使用的修改文本和谈判准备。

你可以回复：生成修改建议。

## 6. 文本修改建议

Use for terms marked `negotiate` or `escalate`, and for user-provided hard-constraint hits.

Default format: one subsection per clause / issue. Do not render 阶段 3 as a compact table by default. Do not put revision text in fenced code blocks by default; use normal Markdown paragraphs so the output remains readable without horizontal scrolling. Use a code block only if the user explicitly asks for a plain-text block.

For each issue:

### [Clause / issue]

问题：...

首选修改文本：
[可直接使用的条款文本]

备选修改文本（如需要）：
[备用条款文本；标明仅作内部修改准备]

内部修改说明（如需要）：
[最低可接受点、需补材料或需内部确认事项。不要外发。]

Do not include `对外可说`, counterparty-facing negotiation scripts, external negotiation checklist, or full internal escalation notes in Stage 3. Those belong to Stage 4.

Prefer surgical edits. Do not provide Word tracked changes, clean copy, or automated revised contract in open source.

Do not put internal fallback or bottom-line language into external-facing text. If a fallback clause is drafted, label it as internal modification preparation unless the user explicitly asks to send a fallback to the counterparty.

After this section, offer only these Chinese next steps, rendered as normal Markdown text rather than a code block:

接下来通常有两个方向：

1. 做“对外谈判清单”
   用来发给供应商/客户。它只放对外要求、对外理由、补料请求和可发送措辞。

2. 做“内部升级说明”
   用来给老板、法务负责人、DPO 或采购决策。它会说明卡点、硬性底线、签署前条件和需要谁拍板。

## 7. 可选派生输出：对外谈判清单

Use only after the core review, or when the current conversation already contains equivalent core review.

If the user explicitly asks for 阶段 4, or asks for one-shot output that clearly includes all stages, generate at least one concrete derived output rather than only a menu.

Default to 对外谈判清单 when the user asks for "四阶段 + 对外谈判清单" or does not specifically request 内部升级说明. After the checklist, guide only to 内部升级说明. Do not append a thin one-paragraph internal escalation note merely because high-risk, blocking, or approval issues exist.

If the user specifically asks for 内部升级说明, or explicitly asks for both 对外谈判清单 and 内部升级说明, generate 内部升级说明 as a separate decision-grade output.

Columns:

- `优先级`
- `事项`
- `对外要求`
- `对外理由`
- `需对方补充材料`

Do not include internal fallback, acceptable bottom line, approval path, walk-away position, or internal risk acceptance in the external negotiation checklist.

If negotiation strategy requires fallback planning, add a separate clearly labeled section after the external checklist:

## 内部谈判底线（不要外发）

- [事项]：最低可接受点 / 可退让范围 / 需要谁拍板。

Missing material requests belong here and in the material completeness check, not in a standalone output mode.

After the negotiation checklist, guide only to "内部升级说明". Do not offer email drafting, single-clause expansion, or additional branches as the default next step.

## 8. 可选派生输出：内部升级说明

Use only after the core review, or when the current conversation already contains equivalent core review.

包括：

- 结论摘要;
- 核心卡点;
- 硬性底线命中、可能命中或未提供;
- 业务 / 签署影响;
- 签署前条件和缺失材料;
- 需要谁决策;
- 建议立场和对外要求;
- 下一步动作.

Keep it concise but decision-grade. Do not compress it into a single paragraph summary. Do not include the full term-by-term table unless the user asks to attach the underlying review.

## 9. 服务协议数据保护条款输出

Use this template when `review_mode = service_clause_review`.

Do not call the material a complete DPA unless the text actually contains a full data processing agreement or data processing addendum. This output still follows the staged flow, but the core review body should focus on whether the service clause can substitute for DPA-grade terms and what must be collected before signing or launch.

### 服务条款分类

| 项目 | 审查结论 |
|---|---|
| 是否为完整 DPA / 数据处理附则 | yes/no |
| 条款类型 | 用户业务数据 / 客户数据 / 数据保护 / 产品数据 / 其他 |
| 所在文件 | 服务协议 / 产品服务协议 / 会员协议 / 订单 / 其他 |
| 可审范围 | 仅本条款 / 本条款 + 主协议 / 需要补附件 |
| 是否足以替代完整 DPA | yes/no/unclear |

### 数据保护条款地图

| 主题 | 条款摘要 | 初步评价 |
|---|---|---|
| 数据归属 | ... | ... |
| 数据类型 | ... | ... |
| 平台可使用数据的目的 | ... | ... |
| 删除 / 备份 / 终止后处理 | ... | ... |
| 技术排障 / 访问 | ... | ... |
| 第三方 / 子处理者 / 关联方 | ... | ... |
| 安全事件 / 泄露通知 | ... | ... |
| 跨境 / 服务区域 | ... | ... |
| 行权协助 | ... | ... |

### 缺失的 DPA 要素

List missing elements compared with a complete DPA / entrusted processing agreement:

- processing purpose;
- processing method;
- data categories;
- data subject categories;
- retention period;
- subprocessor / sub-entrusted processor;
- security measures;
- breach notice;
- data subject request assistance;
- deletion / return / backup deletion;
- audit / certification;
- cross-border transfer;
- liability and priority.

### 采购 / 上线前条件

State:

- what must be requested before signing or launch;
- what may be accepted with internal approval;
- what should be escalated to legal / DPO / security;
- what is a blocking issue.

## 10. 审查依据

List only the basis actually used. Examples:

- provided contract text;
- user-provided cold-start profile;
- GDPR Article 28;
- GDPR Chapter V / SCCs;
- PIPL entrusted processing and cross-border rules;
- US state privacy / sectoral overlay;
- user-supplied privacy policy, PIA, triage, prior review, or standard template.
