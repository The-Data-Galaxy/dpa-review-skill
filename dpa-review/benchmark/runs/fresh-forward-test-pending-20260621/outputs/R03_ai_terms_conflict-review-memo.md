# AI Vendor DPA / AI Product Terms 冲突审查备忘录

## 阶段 1：审查说明、审查画像、材料完整性和数据处理概况

### 审查说明

- 来源状态：用户提供的虚构测试文本，包含 Document A Data Processing Addendum、Document B AI Product Terms、Document C Order Form Note。
- 读取范围：已按三份文件之间的冲突关系审查；未核验供应商官方网站或当前正式版本。
- 文件性质：DPA + AI 产品条款 + 订单备注的组合审查，不是只审 DPA。
- 可选背景：未提供 privacy policy、PIA/DPIA、既往 triage 或既往 DPA 审查；未做一致性检查。
- 行业/敏感数据：提示词、上传文件、输出、API logs、evaluation scores、system traces 等敏感性未知；sectoral overlay 未排除。
- 当前法更新：未做实时法律或转移机制有效性核验。本备忘录是审查支持和修改建议，不是最终法律意见。

### 审查画像

| 项目 | 结论 |
|---|---|
| 我方 | Customer / ExampleCo，正在审查 AI vendor terms |
| 角色判断 | Customer 是 Controller；ModelForge 对 Customer Personal Data 是 Processor |
| 法域重点 | 一般 DPA 审查，参考 GDPR-style processor terms，并重点审查 AI data-use 冲突 |
| 数据敏感性 | prompts、uploaded files、outputs、API logs、evaluation scores、system traces；敏感性未知 |
| 使用场景 | enterprise AI services procurement |
| 谈判地位 | medium |
| 用户硬性底线 | 不得在未明确书面 opt-in 情况下用 prompts、outputs、files、logs 或 content 做 training / model improvement；删除承诺不得被 AI Product Terms 架空 |

### 材料完整性检查

| Material / fact | Status | Why it matters |
|---|---|---|
| Main agreement / MSA | 未提供 | 可能规定优先级、责任限制、定义、数据使用权和变更机制 |
| Order Form / SOW | 仅提供一条备注 | “No training on Customer Content” 有帮助，但 Customer Content 未定义 |
| DPA 正文 | 已提供核心条款 | 足以进行第一轮 DPA / AI Terms 冲突审查 |
| AI Product Terms | 已提供核心条款 | 与 DPA 的目的限制、训练、保留、第三方路由存在直接冲突 |
| DPA schedules / annexes | 未提供 | 数据类别、数据主体、处理地点、TOMs、删除细节不完整 |
| Security annex / TOMs | 未提供 | 无法评估 system traces、logs、human review 的具体安全控制 |
| Subprocessor list | 仅说网站列示，未提供清单 | 无法确认 model providers、embedding providers、vector DB、moderation、observability vendors |
| SCCs / transfer materials | 未提供 | 第三方 model/provider routing 可能涉及跨境传输，机制未知 |
| Retention / deletion details | 存在冲突 | DPA 30 天删除承诺被 AI Terms 的 logs / datasets carve-outs 削弱 |

Scope Check:
- Complete enough for first-pass conflict review: partial, but enough to identify high-risk conflicts.
- Missing materials: MSA, full order form, security annex/TOMs, subprocessor list, transfer terms/SCCs, data categories/data subjects schedule.
- Hidden or incorporated obligations: website subprocessor list, admin-console settings, dashboard deletion behavior, model-provider routing rules.
- Effect on conclusions: 可以识别并谈判核心冲突；不宜给最终签署信心。

### 数据处理概况

| Item | Review finding |
|---|---|
| 控制者 / 委托方 | Customer / ExampleCo |
| 处理者 / 供应商 | ModelForge AI Services, Inc. |
| 角色判断 / 审查姿态 | Customer 作为 controller 审 vendor processor terms |
| Data subjects | 未提供 |
| Data categories | prompts、uploaded files、outputs、API logs、user feedback、evaluation scores、system logs/traces、moderation results、reviewer notes；是否含敏感或受监管数据未知 |
| Processing purposes | DPA：provide、secure、maintain、support AI Services and documented instructions；AI Terms：safety、relevance、latency、retrieval quality、ranking、abuse detection、overall model quality |
| Processing operations | hosting/routing、AI inference、logging、moderation、human review、analytics、quality improvement、de-identification/aggregation、retention/deletion |
| Transfer routes / recipients | third-party model providers、embedding providers、vector databases、moderation tools、observability services；地点和转移机制未提供 |
| Subprocessors | DPA 允许网站列示并 30 天 notice；AI Terms 允许更换 model providers without prior notice，存在冲突 |
| Retention / deletion | DPA：termination 后 30 天删除 Customer Data，除法律要求保留；AI Terms：abuse/security/billing/analytics/evaluation/de-identified model improvement datasets 不随 dashboard deletion 删除，abuse 等最长 3 年 |

## 阶段 2：逐条审查

| 条款 / 问题 | 条款作用 | 条款内容 | 角色影响 | 审查基准 | 风险等级 | 审查意见 | 处理动作 |
|---|---|---|---|---|---|---|---|
| 文件优先级和冲突解决 | 决定 DPA、AI Terms、Order Form 谁控制 | 三份文件均有数据使用规则，但未给出冲突时的优先级 | Controller 无法确保 DPA 指令和 Order Form 隐私控制优先 | DPA / Order Form 的数据保护限制应优先于 AI Product Terms | blocking | 没有 hierarchy 时，AI Terms 可以削弱 DPA 的 purpose limitation、no-training 和 deletion | 升级并谈判 |
| Purpose limitation vs service/model improvement | 限制 processor 只能按指令处理 | DPA 2.1 限于 provide/secure/maintain/support；AI Terms 1.1 允许用 prompts、outputs、feedback、scores、logs 改进 safety、relevance、latency、ranking、overall model quality | Vendor 可能把 Customer Personal Data / content 用于超出 documented instructions 的产品目的 | processor 不应为广泛产品或模型质量目的处理，除非客户明确授权 | blocking | AI Terms 的 improvement scope 明显宽于 DPA，命中 no model improvement hard constraint | 谈判并要求 DPA/Order Form 优先 |
| Training / model improvement ambiguity | 控制 prompts、outputs、files、logs 是否进入训练或模型改进 | DPA 禁止用 Customer Personal Data train/improve general models unless prior authorization；AI Terms 允许 de-identified/filtered/aggregated prompts/outputs model improvement unless disabled；Order Form 写 no training on Customer Content 但未定义 | Opt-out + undefined Customer Content 不能满足 explicit written opt-in | hard constraint 要求 prompts/outputs/files/logs/content 不经书面 opt-in 不得 training/model improvement | blocking | 不能仅因 DPA 写 no training 就认为风险已解决；AI Terms 的 de-identified model improvement 仍保留默认权利 | 升级并谈判 |
| Deletion and retention conflict | 确保 termination/dashboard deletion 后删除 | DPA 5.1 要求 30 天删除 Customer Data except legal retention；AI Terms 2.1/5.2 保留 abuse logs、security logs、aggregated analytics、evaluation datasets、de-identified model improvement datasets，部分最长 3 年 | 删除承诺被产品条款 carve-outs 架空 | retention exceptions 应限于法律、安全、账务必要目的，且隔离、限期、不可训练/改进 | blocking | 直接命中“Deletion commitments must not be undermined by AI Product Terms” | 谈判并要求删除条款优先 |
| Human review and contractors | 控制人员访问 customer content | DPA 仅说 personnel confidentiality；AI Terms 允许 personnel and trusted contractors review flagged content、sampled conversations、system traces，且无需逐次通知 | 可能扩大访问主体和目的，且 contractors 是否为 subprocessors / bound personnel 不清 | human review 应限于必要、授权、最小化、受保密和访问控制约束 | high | “sampled conversations” 和 service quality review 过宽；不要求每次 notice 可接受，但应有类别通知、审计记录和限制 | 谈判 |
| Model providers and change controls | 管理第三方模型/工具接收 prompts/files/outputs | DPA 有 subprocessor website list + 30 days notice；AI Terms 允许第三方 model/providers/tools routing，并可因 availability/performance/safety/cost 无 prior notice 更换 | 第三方 provider 可能处理 Customer Personal Data，绕过 DPA subprocessor notice | subprocessors / onward recipients 应有清单、flow-down、notice、objection/termination right | high | 与 30 天 subprocessor notice 冲突；provider changes 不应以 cost optimization 为由绕过 notice | 谈判并补材料 |
| Security, audit, assistance | 支撑 controller 合规验证 | DPA 未提供 TOMs、audit、DSR/DPIA assistance；security incident only “without undue delay” | Controller 缺少 Article 28-style 完整 processor protections | GDPR-style processor terms 通常需 security measures、assistance、audit/information rights | medium-high | 本案核心风险在 AI data use；但缺失 TOMs/audit/assistance 也应补齐 | 补充材料并谈判 |
| Transfers / cross-border | 管理第三方和跨境传输 | AI Terms 允许多类 providers/tools；没有地点、机制、SCC/DPF 等信息 | Controller 无法判断 transfer compliance | 若发生跨境传输，应明确机制和文件 | medium-high | 转移路径未知，不宜签署前放过 | 补充材料 |

### 阻断说明

| 项目 | 内容 |
|---|---|
| Why blocking | AI Terms 与 DPA / Order Form 在 purpose limitation、training/model improvement、retention/deletion 上直接冲突，且没有优先级条款解决 |
| What is needed to unblock | 明确 DPA / Order Form 数据保护限制优先；把 training/model improvement 改成 explicit written opt-in；限制 retained logs/datasets；定义 Customer Content |
| Can partial review continue | yes，已可继续做冲突修复文本；但不适合给最终签署信心 |
| Who must decide | Legal / DPO / procurement owner；若业务需要接受任何 model improvement，应由 Customer 明确书面批准 |
| Recommended next step | 以 Stage 3 修改文本作为对供应商的首轮红线和 fallback |

## 阶段 3：文本修改建议

### 1. 文件优先级和 AI Terms 冲突解决

问题：DPA、AI Product Terms 和 Order Form Note 同时约束数据使用，但未说明冲突时谁优先。需要让 DPA 和订单隐私控制覆盖 AI Terms 的较宽数据使用权。

首选修改文本：

```text
In the event of any conflict or inconsistency between the DPA, the AI Product Terms, the Order Form, and any admin-console setting, the stricter privacy, security, data-use, retention, deletion, and no-training obligation shall control. The Order Form note "Enterprise privacy controls enabled: No training on Customer Content" and the DPA restrictions on Customer Personal Data shall prevail over any contrary right in the AI Product Terms.
```

退让方案：

```text
The AI Product Terms apply only to the extent they do not permit processing, retention, disclosure, model improvement, or human review of Customer Content or Customer Personal Data beyond the DPA, the Order Form, or Customer's documented instructions.
```

谈判说明：如果供应商不同意总优先级，至少要求 training/model improvement、de-identified data use、retention/deletion、subprocessor/model-provider notice 四类条款明确由 DPA / Order Form 控制。

### 2. No training / model improvement 和 Customer Content 定义

问题：AI Terms 允许 de-identified, filtered or aggregated prompts and outputs 用于 model improvement unless disabled，属于 opt-out，不符合“explicit written opt-in”。Order Form 的 Customer Content 未定义，无法覆盖 logs、files、outputs、scores、traces 等。

首选修改文本：

```text
"Customer Content" means all data, content, files, prompts, inputs, outputs, API requests and responses, user feedback, evaluation scores, system logs, API logs, model traces, moderation results, reviewer notes, metadata, and other information submitted to, generated by, or derived from Customer's use of the AI Services, including any de-identified, aggregated, filtered, tokenized, embedded, transformed, or derivative form of the foregoing.

ModelForge shall not use Customer Content or Customer Personal Data to train, fine-tune, improve, evaluate, benchmark, validate, or otherwise develop any model, model weights, model outputs, retrieval/ranking system, safety system, or service-quality system, except where Customer gives explicit prior written opt-in for a specifically described use case. Admin-console defaults, opt-out settings, product documentation, or implied use of the Services do not constitute written opt-in.
```

退让方案：

```text
ModelForge may use aggregated operational metrics that do not include or derive from prompts, files, outputs, API logs, system traces, evaluation datasets, or Customer-identifiable information solely for capacity planning, billing integrity, and security operations. Any model improvement, product improvement, evaluation, or benchmarking use of Customer Content requires Customer's prior written opt-in.
```

谈判说明：硬性底线应坚持“opt-in only”。如果供应商坚持 de-identified analytics，退让只能限于非内容类、非日志内容、不可反推客户或用户的运营指标，并明确不得用于 model improvement。

### 3. De-identified / aggregated data use

问题：AI Terms 把 de-identified、filtered、aggregated prompts/outputs 作为默认可用的 model improvement 数据，没有说明 de-identification 标准、不可重识别、客户隔离、退出后的处理或是否覆盖 outputs。

首选修改文本：

```text
No de-identified, aggregated, filtered, tokenized, embedded, or derivative form of Customer Content may be used for model training, model improvement, product improvement, evaluation datasets, benchmarking, or similar purposes unless Customer has provided prior written opt-in. Any permitted de-identified use must be documented, must not identify or reasonably permit re-identification of Customer, Customer users, or data subjects, must not contain prompts, files, outputs, API logs, system traces, or evaluation records, and must be subject to a contractual prohibition on re-identification.
```

退让方案：

```text
If Customer separately approves a limited de-identified analytics use, such use shall be limited to aggregate service reliability, security, and usage metrics; shall exclude prompts, files, outputs, API logs, system traces, and evaluation datasets; shall not be used to improve models or model quality; and shall cease prospectively upon Customer's written notice.
```

谈判说明：不要把“de-identified”当作自动豁免。至少保留：不进模型改进、不含 prompts/outputs/logs/traces/evaluation datasets、不可重识别、客户可停止。

### 4. Retention / deletion carve-outs

问题：DPA 的 30 天删除承诺被 AI Terms 中 dashboard deletion exceptions 和 3 年 abuse monitoring retention 削弱，且 evaluation datasets / de-identified model improvement datasets 不应在无 opt-in 情况下保留。

首选修改文本：

```text
Upon Customer's deletion instruction or termination/expiration of the Services, ModelForge shall delete or return Customer Data, Customer Personal Data, and Customer Content within 30 days, except to the extent retention is strictly required by applicable law. Product terms, dashboard behavior, abuse-monitoring terms, analytics terms, evaluation datasets, or de-identified/model-improvement datasets shall not extend or override this deletion obligation.

Any legally required or security-required retained copy must be limited to the minimum necessary data, isolated from production and model-improvement systems, protected under the DPA, used only for the required legal or security purpose, deleted when the retention basis expires, and excluded from model training, model improvement, product improvement, analytics, benchmarking, and evaluation datasets. ModelForge shall provide written deletion confirmation upon request.
```

退让方案：

```text
ModelForge may retain narrowly scoped security, abuse, billing, or legal-compliance records only for a documented retention period, only where reasonably necessary, and only if such records are not used for model training, model improvement, product improvement, evaluation datasets, or analytics unrelated to the specific retained purpose. Retained records must be deleted or irreversibly anonymized at the end of the documented retention period and remain subject to confidentiality, access controls, and audit/reporting obligations.
```

谈判说明：用户硬性底线要求删除承诺不能被 AI Terms 架空。可以讨论安全/账务/法律保留，但不能接受 evaluation datasets 或 de-identified model improvement datasets 作为删除例外。

### 5. Human review and contractor controls

问题：AI Terms 允许 personnel and trusted contractors review flagged content、sampled conversations、system traces，并说明不需逐次通知。范围过宽，且 contractors、review notes、quality review 的处理边界不清。

首选修改文本：

```text
ModelForge may permit human review of Customer Content only where strictly necessary to provide support requested by Customer, investigate a specific security or abuse incident, comply with applicable law, or resolve a documented service error affecting Customer. Human review shall be limited to the minimum necessary content, performed by authorized personnel or approved subprocessors bound by written confidentiality and data-protection obligations, logged, access-controlled, and subject to audit or reporting on request.

ModelForge shall not review sampled conversations, prompts, outputs, files, logs, system traces, or reviewer notes for service quality, model quality, product improvement, or model improvement unless Customer has provided prior written opt-in. Contractor review of Customer Content is permitted only where the contractor is listed as an approved subprocessor or is otherwise bound by equivalent written obligations and Customer has received the applicable notice.
```

退让方案：

```text
ModelForge is not required to notify Customer of each individual review event, but must provide advance category-level disclosure of review purposes, reviewer categories, contractor/subprocessor involvement, retention of reviewer notes, and controls; must notify Customer promptly of material abuse/security investigations involving Customer Content where legally and operationally permitted; and must provide review logs or summaries upon reasonable request.
```

谈判说明：逐次通知可以退让，但要换取类别通知、访问日志、contractor/subprocessor 约束、目的限制，并删除“sampled conversations for service quality”这类宽口径。

### 6. Model providers, subprocessors, and provider-change notice

问题：DPA 给 subprocessor 30 天 notice；AI Terms 允许 route prompts/files/outputs to third-party providers/tools，并可 without prior notice change providers for availability/performance/safety/cost。该条可能绕开 subprocessor notice 和 transfer review。

首选修改文本：

```text
Any third-party model provider, embedding provider, vector database, moderation provider, observability provider, contractor, or other third party that processes Customer Content or Customer Personal Data shall be treated as a subprocessor or onward recipient under the DPA. ModelForge shall maintain a current list of such providers, impose written flow-down obligations no less protective than the DPA, remain responsible for their acts and omissions, and provide at least 30 days' prior notice before adding or replacing any such provider.

Customer may object to a new or replacement provider on reasonable privacy, security, transfer, confidentiality, or regulatory grounds. If the parties cannot resolve the objection, Customer may suspend the affected routing or terminate the affected Services without penalty.
```

退让方案：

```text
Emergency provider changes may occur without 30 days' prior notice only where necessary to address an imminent security, availability, or safety incident, and not for ordinary cost optimization. ModelForge must notify Customer as soon as reasonably practicable, identify the provider and processing location/category, confirm equivalent protections and transfer mechanism, and provide Customer a reasonable objection or termination right for continued processing.
```

谈判说明：供应商可能需要 operational flexibility，但 cost optimization 不应绕过 notice。至少保留 provider list、flow-down、责任承担、transfer mechanism、emergency-only exception、post-change notice 和 objection/termination right。

### 7. Signing / procurement before-reliance conditions

问题：材料缺口会影响最终签署判断，尤其是 security annex、subprocessor list、transfer mechanism、data category schedule 和 MSA priority/liability。

首选修改文本：

```text
Before execution or production use, ModelForge shall provide the current subprocessor and model-provider list, security measures/TOMs, transfer mechanism documentation, retention schedule for logs and datasets, human-review controls, and the applicable order-form privacy settings. These materials shall be incorporated into the Agreement or otherwise made contractually binding and shall not reduce the protections in the DPA or Order Form.
```

退让方案：

```text
If not incorporated at signature, the missing materials must be provided before production processing of Customer Content, and Customer's obligation to use the Services for production workloads is conditioned on Customer's reasonable acceptance of those materials.
```

谈判说明：在 no-training、deletion 和 provider-notice 冲突修好前，不建议把该条款包作为可签署状态处理；若业务必须推进，应限于测试/低敏数据并禁用 Customer Content 上传，直至补齐材料和修复冲突。

接下来通常有两个方向：

1. 做“对外谈判清单”
   用来发给供应商/客户或给业务同事对齐口径。它会整理要改的条款、理由、退让方案和补料请求。

2. 做“内部升级说明”
   用来给老板、法务负责人、DPO 或采购决策。它会说明卡点、硬性底线、签署前条件和需要谁拍板。
