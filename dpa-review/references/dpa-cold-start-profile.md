# DPA 冷启动画像

Keep cold-start configuration because DPA review depends on the user's role, risk appetite, data types, and negotiation posture. However, collect only DPA-relevant information.

## Core Questions

If no profile is available, ask these first and stop before substantive review:

1. Our role: customer/controller, vendor/processor, platform/intermediary, or unknown?
2. Main jurisdiction: GDPR, China/PIPL, US, multi-jurisdiction, or another?
3. Data sensitivity: ordinary business data, personal data, or sensitive/regulated data such as health, children, financial, biometric, location, government, or employee data?
4. Use context: testing, low-risk procurement, production launch, enterprise customer deal, regulated deployment, or unknown?
5. Negotiation leverage: strong, medium, weak, or unknown?
6. Hard constraints: any non-acceptable points, or not provided?

If the user does not answer, do not proceed to Review Profile Confirmation, material completeness conclusions, data processing overview, signing posture, issue spotting, term-by-term review, text modification suggestions, or derived outputs. Proceed with labeled assumptions only when the user expressly asks for an assumption-based, urgent, or quick initial review.

Do not ask the user to choose an output mode during cold start. The open-source review proceeds through the required core flow after profile confirmation.

## Assumption-Based Quick Review

Use this path only when the user explicitly asks to proceed without a complete review profile, for example:

- `先按假设审`
- `快速初审`
- `直接先看风险`
- `不知道的标未知`
- `按现有信息先审`
- `urgent review`
- `proceed with assumptions`

When using this path, include this Chinese banner near the beginning of the first substantive output:

```text
> 假设推进说明：你要求在画像不完整的情况下先做初审。我会把缺失事实标为 `unknown`，不会替你创造谈判地位或硬性底线。本轮适合发现问题，不适合作为最终签署意见。
```

Default assumptions:

| Field | Default handling |
|---|---|
| source | `user_provided`, unless the source is a URL, index page, unreadable, or unclear |
| role | infer only from document surface text; if unclear, mark `unknown` |
| jurisdiction | infer only from document text; if unclear, mark `unknown` |
| data sensitivity | `unknown` unless the text shows sensitive or regulated data |
| use context | `unknown` unless the text shows product/service context |
| negotiation leverage | `unknown` |
| hard constraints | `not provided` after user authorized assumptions; do not invent |

Even in assumption-based review, perform source verification and document classification before issue spotting. Do not provide final signing advice unless missing facts are resolved.

## Initial Gate Output

When the first user request is only "review this DPA" or equivalent and the profile is missing, the response should be a cold-start gate, not a review. It may acknowledge the file and visible metadata, but it must not include:

- material completeness conclusions;
- data processing overview;
- top risks;
- signing posture;
- clause-by-clause comments;
- output mode choices or derived-output choices;
- "hard constraint: not provided" unless the user already said none/unknown/skip.

Use a concise Chinese pattern:

```text
我先不直接出审查结论，因为 DPA 审查需要先固定我方画像和审查口径。请先确认/补充：

1. 我方身份：Company 是客户/控制者，还是供应商/处理者/服务提供商？如果不确定，我可以先按文件表面角色判断。
2. 重点法域：GDPR、中国/PIPL、美国州法、多法域，还是其他？
3. 数据敏感度：普通业务数据、一般个人信息，还是敏感/受监管数据？
4. 使用场景：测试、低风险采购、生产上线、企业客户交易、受监管部署，还是不确定？
5. 谈判地位：强/中/弱/未知？
6. 硬性底线：是否有不能接受的点？如果没有，也请回复“暂无/未知”。

确认后我会先给“审查画像 + 审查手册”，再先做材料完整性检查和数据处理概况；确认这个事实层没问题后，再继续逐条审查和文本修改建议。不会在冷启动阶段让你选择输出模式。
```

## DPA 审查手册问题

Ask these when the user wants a negotiation-ready review, signing-risk view, text modification suggestions, or repeatable profile. If time is short, list unanswered fields as assumptions or missing playbook facts.

| Field | Question |
|---|---|
| Hard constraint | What is a non-acceptable point? Examples: unrestricted liability disclaimer, model training, broad product improvement, no deletion, no transfer mechanism, no breach notice, no audit/evidence. |
| Permitted use | Should processing be limited to providing the service, or can analytics/product improvement be accepted? |
| AI/model training | Is training, fine-tuning, product improvement, or telemetry use allowed, opt-in only, opt-out, or prohibited? |
| Subprocessors | Require prior approval, notice + objection, public list, or general authorization? |
| Cross-border transfer | Required mechanism: SCC, DPF, China SCC, security assessment, certification, localization, or case-by-case? |
| Breach notice | Required timing: 24h, 48h, 72h, without undue delay, or other? |
| Deletion/return | Required timeline, backup cycle, and proof/certification? |
| Security evidence | Required evidence: SOC 2, ISO 27001, security whitepaper, MLPS, pentest summary, audit report, or other? |
| Audit | Require direct audit, independent reports, incident-triggered audit, or no audit? |
| Unilateral changes | Are material DPA changes a hard constraint, notice-only, opt-out, or acceptable at renewal? |
| Liability/escalation | What issues must be escalated to CEO/legal/DPO/external counsel? |
| Disputes/governing law | Should governing law, venue, or arbitration be reviewed? |

## Review Profile Fields

Store or infer:

- default role: customer/controller, processor/vendor, subprocessor, joint controller, platform, unknown;
- jurisdiction focus;
- use context;
- negotiation leverage;
- data sensitivity and prohibited data;
- hard constraints: user-provided only, or `not provided`;
- likely negotiation concerns: assistant-identified concerns that are not user-provided hard constraints;
- acceptable processing purposes;
- model training / product improvement position;
- subprocessor approval or objection standard;
- international transfer requirements;
- breach notice timing;
- deletion/return timeline and proof;
- security evidence required;
- audit/reporting requirement;
- unilateral amendment tolerance;
- liability or escalation threshold;
- governing law / dispute resolution concern;
- preferred output language and format.

## Common Controller-Side Defaults

Use only as defaults when the user has not provided a review profile:

- processing limited to providing the services;
- no model training or unrelated product improvement without express permission;
- subprocessor list plus advance notice and objection right;
- valid transfer mechanism for cross-border or third-country transfers;
- breach notice with a fixed timeline where possible;
- deletion or return after termination with confirmation;
- security measures specific enough to audit;
- audit right or independent audit report;
- unilateral material changes should require advance notice and a meaningful exit.

## Common Processor / Service Provider Defaults

Use these when the user's side is the processor, service provider, vendor acting on instructions, or similar role:

- processing should occur only on documented controller/platform instructions;
- the controller/platform remains responsible for lawfulness of instructions, notices, consents, legal basis, and purpose determination, except where the processor acts outside instructions;
- data categories and sensitivity are needed for scope, security configuration, feasibility, subprocessors, and incident response, not to shift controller-level compliance ownership to the processor;
- regional terms should be treated as part of the processor instruction package when they change operational, technical, or legal obligations;
- audit, monitoring, and security assessments are acceptable in principle but should be scoped to the relevant data and DPA compliance, confidential, reasonable, non-disruptive, and able to use certifications/reports where appropriate;
- incident notice should have a clear trigger, timeline, required contents, rolling updates, and no forced admission or final conclusion before investigation;
- deletion/return should follow controller instructions but include a feasible execution period, backup deletion cycle, legal-retention exception, and written confirmation where appropriate;
- subprocessor terms should preserve necessary vendors and infrastructure providers, subject to written flow-down obligations and reasonable disclosure or notice.

## When to Stop and Ask

Ask before final recommendation when:

- data sensitivity is unknown but the DPA permits broad data categories;
- the jurisdiction is unclear and transfer/security conclusions depend on it;
- the user's legal role is unclear or the DPA contains multiple role paths for the user's side;
- hard constraints are unknown and the user asks for negotiation/text-modification/signing-risk output;
- negotiation leverage is unknown and the user asks for text modification suggestions, fallback positions, or signing-risk recommendations;
- user asks for sign/no-sign but risk appetite is unknown;
- the document references a main agreement, SCCs, security annex, or subprocessor list that is missing.

## Review Profile Confirmation

After cold start and before substantive conclusions, produce a concise confirmation. This confirmation is a separate checkpoint. Unless the user already authorized assumptions or asked to proceed immediately, ask the user to confirm or correct it before producing the material completeness check, data processing overview, term-by-term review, or text modification suggestions:

- user's side and role, in natural language;
- initial role judgment from the DPA, with uncertainty and missing contracts called out;
- jurisdiction focus;
- data sensitivity posture;
- use context;
- negotiation leverage;
- hard constraints if user-provided, otherwise `not provided`;
- likely negotiation concerns, clearly separated from hard constraints;
- review playbook / audit lens.

Example:

```text
我会先按以下画像审查，请确认或修正。确认后我会先进入材料完整性检查和数据处理概况；逐条审查和文本修改建议会在下一步继续：

- 我方：Company
- 初步角色判断：文件表面上把 Company 放在服务提供方/处理者位置；但你对角色仍不确定，需主协议/SOW 确认
- 法域重点：GDPR
- 数据类型：未知，按可能涉及个人数据处理处理；敏感/受监管数据待确认
- 使用场景：向 Meta 提供技术服务
- 谈判地位：未提供/不确定
- 硬性底线：暂无/未知（用户已确认）

审查手册：
- 按处理者边界审查，不把控制者的合法性基础、告知、同意、目的决定责任转给 Company；
- 重点看书面指令、区域条款、数据类别披露、安全配置、转包处理者、审计/评估边界、事件通知、删除返还、单方更新；
- 第三方/控制者路径仅作为条件路径，除非主协议另有约定。
```
