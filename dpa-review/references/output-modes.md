# 输出方式

冷启动阶段不要询问输出方式。不要展示六种并行扩展选项。

`references/output-state-machine.md` 是唯一输出流程真源。本文件只提供阶段和派生输出的补充模板及措辞。如两者冲突，以 `references/output-state-machine.md` 为准。

Open-source DPA review uses a required staged flow: 阶段 1：材料完整性检查 + 数据处理概况 -> 阶段 2：逐条审查 -> 阶段 3：文本修改建议 -> 阶段 4：可选派生：谈判清单或内部升级说明。

默认分阶段输出。除非用户明确要求“一次性完整输出”“直接全部做完”或类似表达，不要在一个回答中输出所有核心阶段。一次性完整输出默认包括阶段 1、阶段 2 和阶段 3；只有用户要求“全部阶段”“四阶段”“谈判清单”“内部升级说明”或类似表达时，才包括阶段 4。

User wording does not override gates. If the user asks for internal escalation notes, talking points, negotiation list, text modification suggestions, or contract revision before earlier stages are complete, run the earlier stages first and explain briefly why.

不要向普通用户展示 `term_by_term_review`、`redline_pack`、`negotiation_checklist`、`escalation_memo` 等内部模式名。使用中文描述。

普通用户可见引导使用中文优先措辞。避免不必要英文和内部模式名。使用“内部升级说明”“文本修改建议”“硬性底线”“退让方案”“可直接使用”“阶段”。

## 阶段 1：材料完整性检查 + 数据处理概况

作用：先判断材料是否可审，以及文本实际描述的数据处理关系。

包括：

- reviewer note;
- review profile confirmation, if not already confirmed;
- material completeness check;
- data processing overview;
- optional context status.

Keep this stage compact. Do not include full clause-by-clause analysis or text modification language here.

End with this kind of Chinese guidance as normal Markdown text:

下一步建议先做“逐条审查”。

它的作用是：按数据处理协议的核心条款逐项判断哪些可以接受、哪些需要澄清、哪些需要谈判，避免直接跳到修改文本时漏掉风险。

你可以回复：
1. 继续逐条审查
2. 先暂停，我补充缺失材料

## 阶段 2：逐条审查

作用：执行 DPA 核心逐条审查。

在阶段 1 后使用。

Use this fixed structure:

1. 审查口径：1-3 句话说明用户侧、角色、法域重点、使用场景、谈判地位和硬性底线。
2. 风险总览：使用 3 列表格，列名固定为 `风险`、`等级`、`处理动作`。
3. 逐项审查：按风险总览的重要问题逐项展开，用短分节 / 问题卡片。
4. 下一步：只引导“文本修改建议”。

For each material issue in 逐项审查, include:

- 条款 / 问题;
- 条款内容;
- 为什么重要 / 角色影响;
- 审查意见;
- 处理动作：接受 / 澄清 / 谈判 / 补充材料 / 升级.

Keep the table readable:

- group clearly low-risk boilerplate clauses where appropriate;
- focus detail on clauses that affect signing, negotiation, or the user's hard constraints;
- always keep 风险总览 as a compact table; it should scan well and usually have only the 3 fixed columns;
- for long contracts or more than 6 issues, use issue cards / short sections after the overview instead of a wide table;
- use icon risk lights: `🔴` / `🟡` / `🟢`, with optional short labels such as `🔴 阻断`, `🟡 需谈判`, `🟢 可接受`;
- do not include preferred modification text, fallback language, negotiation script, negotiation checklist, or internal escalation note.

End with this kind of Chinese guidance as normal Markdown text, not a code block:

下一步建议做“文本修改建议”。

它的作用是：把刚才逐条审查中标记为“需要谈判 / 需要升级 / 命中硬性底线”的条款，转成可以直接使用的修改文本和谈判准备。

你可以回复：生成修改建议。

## 阶段 3：文本修改建议

作用：把已审查出的问题转化为可直接使用的合同修改文本。

在阶段 2 后使用；如果对话中已经有等同的逐条审查，也可以使用。

默认按条款 / 问题分节输出，不使用紧凑表格作为主体。首选修改文本和备选修改文本使用普通 Markdown 段落呈现，不默认使用代码块。

For each negotiated issue, include:

- clause reference;
- problem;
- preferred revision text;
- fallback revision text where needed, clearly marked as internal modification preparation;
- internal modification note where needed, including what to preserve if the counterparty rejects the preferred language;
- whether the issue hits a user-provided hard constraint, may hit it, or is an ordinary negotiation concern.

Do not include `对外可说`, counterparty-facing negotiation scripts, external negotiation checklist, or full internal escalation notes in Stage 3. Those belong to Stage 4.

Do not use fenced code blocks for revision text by default. Use normal Markdown paragraphs. Use a code block only if the user explicitly asks for a plain-text block.

Prefer surgical edits. Redraft only the smallest unit needed: word, phrase, sentence, subclause, then whole clause only when smaller edits would be harder to understand.

Negotiation leverage affects strategy, not legal risk:

- 强：给直接修改要求和更强立场。
- 中：给优先级、首选要求和可控退让路径。
- 弱：给最低可接受保护、补材料请求、内部风险接受路径和更温和的合同修改文本。对外沟通措辞留到阶段 4。

Open-source boundary:

- Provide text modification suggestions only.
- Do not claim to generate Word tracked changes, clean copies, or automated document revision.
- If the user asks for Word tracked changes or a clean revised contract, say that capability is outside the open-source-lite scope and offer text modification suggestions instead.

End with this exact style of Chinese guidance as normal Markdown text, not a code block:

接下来通常有两个方向：

1. 做“对外谈判清单”
   用来发给供应商/客户。它只放对外要求、对外理由、补料请求和可发送措辞，不放内部底线或可接受退让。

2. 做“内部升级说明”
   用来给老板、法务负责人、DPO 或采购决策。它会说明这份协议卡在哪里、是否碰到硬性底线、签署前需要谁拍板。

## 派生输出：对外谈判清单

作用：帮助用户对外谈判。

只在阶段 3 之后使用；如果当前对话已经包含等同的审查和文本修改建议，也可以使用。

包括：

- 优先级;
- 事项;
- 对外要求;
- 对外理由;
- 需对方补充材料;
- 可发送给供应商/客户的建议措辞.

不要在对外谈判清单中写入可接受退让、内部底线、walk-away 条件、是否可以签但接受风险、内部审批条件或需要谁拍板。

如果需要谈判底线，另设：

## 内部谈判底线（不要外发）

该部分只供内部使用。

Do not create a separate missing-material mode. Missing materials live here and in 阶段 1.

End with Chinese guidance as normal Markdown text:

下一步建议做“内部升级说明”。

它的作用是：把这份对外谈判清单中的关键卡点、硬性底线、签署前条件和需要拍板的问题，整理成给老板、法务负责人、DPO 或采购决策人看的内部说明。

你可以回复：生成内部升级说明。

## 派生输出：内部升级说明

作用：给老板、法务负责人、DPO、采购或其他内部决策人做决策级说明。

前提：

- material completeness check completed;
- data processing overview completed;
- term-by-term review completed or summarized in the conversation;
- text modification suggestions generated or at least modification targets identified;
- hard constraints tested without inventing new hard constraints.

包括：

- 结论摘要;
- 核心卡点;
- 硬性底线命中、可能命中或未提供;
- 业务 / 签署影响;
- 签署前条件和缺失材料;
- 需要谁决策;
- 建议立场和对外要求;
- 下一步动作.

保持简洁，但不能压缩成一段摘要。不要附完整逐条审查表，除非用户要求附底层审查。

End with Chinese guidance as normal Markdown text:

下一步可以继续：
1. 转成对外谈判清单：用于发给供应商/客户。
2. 补充修改建议和退让方案：用于把内部决策落实成具体修改语言。
3. 进入签署前检查：用于判断是否还有签署前必须解决的条件。

## Removed From Open Source

- Full formal report: do not offer as an open-source mode. If the user asks for a full formal report, explain that open-source-lite focuses on staged review, text modification suggestions, negotiation checklist, and internal escalation note.
- Standalone missing-material request: do not offer as a separate mode. Include missing items in 阶段 1 and the negotiation checklist.
- Word tracked changes / clean copy / automated revised contract: commercial-reserved.
