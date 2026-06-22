# GLOBAL-AI-FIXTURE-05 完整端到端测试输出

测试指令：用户已提供审查画像，并明确要求一次性输出完整阶段，包括对外谈判清单和内部升级说明。

## 阶段 1：审查说明、审查画像、材料完整性检查和数据处理概况

### 审查说明

| 项目 | 内容 |
|---|---|
| 来源状态 | 用户提供的测试样本 |
| 文件性质 | DPA + AI Product Terms + Order Form Note 的组合审查 |
| 读取范围 | Document A、Document B、Document C 全部可见文本 |
| 官方当前版本核验 | 未核验，本次仅基于用户提供文本 |
| 审查限制 | 未提供主协议、安全附件、子处理者清单、后台隐私控制截图、具体模型供应商清单 |

### 审查画像

| 项目 | 内容 |
|---|---|
| 用户侧 | 假设为客户 ExampleCo Ltd. |
| 角色判断 | Customer 是控制者，ModelForge 作为处理者处理 Customer Personal Data |
| 法域重点 | 跨境 SaaS / AI 服务 DPA，重点看 GDPR 风格处理者义务、AI 产品条款一致性和模型改进限制 |
| 数据敏感性 | 未明确；文本覆盖 prompts、outputs、files、logs、feedback、evaluation scores 和 system traces |
| 使用场景 | 企业 AI 服务、提示词、文件上传、输出、API 日志、模型路由和人工审核 |
| 谈判地位 | 未提供，按企业客户采购 AI 服务处理 |
| 硬性底线 | Order Form 写明 No training on Customer Content，但 Customer Content 未定义 |

### 材料完整性检查

| 材料 / 事实 | 状态 | 为什么重要 |
|---|---|---|
| DPA | 已提供 | 可审查处理者基础义务 |
| AI Product Terms | 已提供 | 与 DPA 存在关键冲突 |
| Order Form Note | 已提供 | 含 No training on Customer Content 承诺，但定义缺失 |
| 主协议 | 未提供 | 无法判断文件优先级、责任、赔偿和终止 |
| 安全附件 | 未提供 | 无法判断访问控制、日志和人审控制 |
| 子处理者 / 模型供应商清单 | 未提供 | 无法确认第三方模型、向量库、moderation 和 observability 接收方 |
| 后台企业隐私控制 | 未提供 | 无法确认 opt-out 是否默认开启或可审计 |

结论：材料足以识别核心冲突，但签署前需要主协议、文件优先级、Customer Content 定义、模型供应商清单、安全附件和后台配置证明。

### 数据处理概况

| 项目 | 审查发现 |
|---|---|
| 控制者 / 客户 | ExampleCo Ltd. |
| 处理者 / 供应商 | ModelForge AI Services, Inc. |
| 数据主体 | 未说明，取决于客户上传内容和终端用户使用场景 |
| 数据类别 | Customer Personal Data、prompts、uploaded files、outputs、API logs、system logs、feedback、evaluation scores、moderation results、model traces、reviewer notes |
| 敏感数据 | 未说明 |
| 处理目的 | DPA：提供、安全、维护和支持 AI 服务；产品条款：安全、相关性、延迟、检索、排序、滥用检测和整体模型质量改进 |
| 处理操作 | 接收、路由、存储、监测、审查、保留、删除、去标识化、聚合、模型改进 |
| 处理地点 / 传输路径 | 未说明；可能涉及第三方模型、embedding、向量数据库、moderation 和 observability 服务 |
| 子处理者 / 接收方 | 第三方模型提供商、embedding providers、vector databases、moderation tools、observability services，具体名单未提供 |
| 保存 / 删除 | DPA：终止后 30 日删除；产品条款：保留 abuse logs、security logs、billing records、aggregated analytics、evaluation datasets、de-identified model improvement datasets |
| 缺失事实 | Customer Content 定义、文件优先级、后台关闭设置、模型供应商清单、保留期限和删除证明 |

## 阶段 2：逐条审查

| 条款 / 问题 | 条款作用 | 条款内容 | 角色影响 | 审查基准 | 风险等级 | 审查意见 | 处理动作 |
|---|---|---|---|---|---|---|---|
| DPA 2.1 vs AI Terms 1.1 目的限制冲突 | 限定处理者只能按客户指示处理 | DPA 限于提供、安全、维护和支持；产品条款允许改进安全、相关性、延迟、检索、排序、滥用检测和整体模型质量 | 产品条款扩展了处理目的，可能超出客户指示 | 处理者的二次使用应有明确授权、范围限制和文件优先级 | high | 不能只按 DPA 判断，应把产品条款纳入同一审查 | 谈判 |
| DPA 2.2 vs AI Terms 1.2 vs Order Form 训练 / 模型改进 | 判断不训练承诺是否真实有效 | DPA 要 prior written authorization；产品条款允许去标识化 prompts/outputs 用于 model improvement，除非后台关闭；订单写 No training on Customer Content | Customer Content 未定义，后台 opt-out 机制可能削弱订单承诺 | 不训练承诺应覆盖 prompts、outputs、logs、feedback、evaluation datasets 和衍生数据 | blocking | 文件优先级、定义和 opt-out 关系不清，是签署前阻断项 | 升级 |
| DPA 5.1 vs AI Terms 2.1 / 5.2 删除冲突 | 约定终止后的删除和保留例外 | DPA 30 日删除；产品条款保留 abuse logs、security logs、billing records、aggregated analytics、evaluation datasets 和 de-identified model improvement datasets | 删除义务被过宽例外削弱，数据可能留在模型改进链路 | 保留例外应限于必要目的、期限、访问控制和不得训练 / 改进模型 | high | evaluation datasets 和 model improvement datasets 不应无限期例外 | 谈判 |
| AI Terms 2.2-2.3 人工审查 | 允许人员和承包商审查内容 | 可审查 flagged content、sampled conversations、system traces，且无需逐次通知 | 扩大客户内容访问面，影响保密和访问控制 | 人审应限于必要场景、授权人员、保密、访问日志和客户控制 | medium-high | 必要安全审查可接受，但抽样和承包商访问边界不足 | 谈判 |
| DPA 4.2 vs AI Terms 3.2 模型供应商变更 | 管理第三方模型和子处理者 | DPA 30 日通知；产品条款允许因可用性、性能、安全或成本优化无事先通知更换模型提供商 | 可能绕开子处理者通知和客户异议权 | 实质接收客户数据的第三方应有通知、清单和异议机制 | high | 成本优化不应成为绕开通知的理由 | 谈判 |
| AI Terms 4.1 输出使用保留权 | 约定输出归属和二次使用 | 客户拥有 inputs 和 outputs，但供应商保留使用 de-identified outputs 做 service improvement | 输出可能包含客户机密、个人信息或业务内容 | 输出使用应受不训练承诺、DPA 和 Customer Content 定义约束 | medium-high | 需要和训练 / 模型改进条款一起修 | 谈判 |
| AI Terms 4.2 输出准确性免责声明 | 分配 AI 输出质量风险 | 不保证输出唯一、准确、不侵权或适用 | 不是纯 DPA 问题，但影响 AI 服务采购和上线治理 | 可通过主协议、产品条款或 AI 使用政策另行处理 | medium | 作为商业和产品风险记录，不替代 DPA 审查 | 澄清 |

## 阶段 3：文本修改建议

### 1. 文件优先级和 Customer Content 定义

问题：Order Form 写明 No training on Customer Content，但 Customer Content 未定义；AI Product Terms 又允许去标识化 prompts 和 outputs 用于 model improvement。

首选修改文本：

```text
In the event of any conflict between the Order Form, the Data Processing Addendum, and the AI Product Terms regarding Customer Content, Customer Personal Data, prompts, outputs, uploaded files, API logs, system traces, feedback, evaluation scores, moderation results, reviewer notes, or derived datasets, the Order Form and the Data Processing Addendum will prevail.

"Customer Content" includes all prompts, uploaded files, inputs, outputs, API logs, system traces, user feedback, evaluation scores, moderation results, reviewer notes, and any datasets or derivatives generated from the foregoing.
```

退让方案：

```text
For purposes of the "No training on Customer Content" commitment, Customer Content includes at least Customer prompts, uploaded files, outputs, API logs, and datasets derived from Customer prompts, files, or outputs.
```

谈判说明：如果对方不同意完整定义，至少保留 prompts、files、outputs、API logs 和 content-derived datasets；不能接受仅覆盖上传文件。

### 2. 训练和模型改进限制

问题：产品条款允许去标识化、过滤或聚合后的 prompts / outputs 用于 model improvement，除非客户在后台关闭。这与 DPA 和订单承诺冲突。

首选修改文本：

```text
ModelForge will not use Customer Content or Customer Personal Data, including de-identified, filtered, aggregated, derived, or transformed prompts, outputs, logs, feedback, evaluation scores, moderation results, reviewer notes, or datasets, to train, fine-tune, improve, evaluate, or develop any general, foundation, shared, or non-Customer-specific model or AI service, unless Customer expressly authorizes such use in the Order Form.
```

退让方案：

```text
ModelForge may use aggregated operational metrics that do not contain and are not derived from Customer Content solely for security, reliability, latency, abuse prevention, and service availability, provided such use does not train, fine-tune, improve, evaluate, or develop any general, foundation, shared, or non-Customer-specific model.
```

谈判说明：如果对方坚持服务优化，底线应退到非内容型运营指标，不能让 prompts、outputs、logs、feedback 或 evaluation datasets 进入模型改进链路。

### 3. 删除和保留例外

问题：产品条款保留 evaluation datasets 和 de-identified model improvement datasets，削弱 DPA 的 30 日删除承诺。

首选修改文本：

```text
Upon termination or Customer's deletion request, ModelForge will delete Customer Content and Customer Personal Data within thirty (30) days, including prompts, outputs, uploaded files, API logs, system traces, evaluation datasets, and content-derived model improvement datasets, except to the extent retention is strictly required by law.

Any retained security, abuse, billing, or legal compliance records must be access-restricted, retained only for the documented purpose, and not used for model training, model improvement, product improvement, analytics, benchmarking, or evaluation datasets.
```

退让方案：

```text
ModelForge may retain narrowly scoped security, abuse, billing, and legal compliance records for a documented retention period, provided they are segregated from model improvement datasets and are not used to train, fine-tune, improve, evaluate, or develop models or AI services.
```

谈判说明：如果对方不同意删除所有日志，至少要保留隔离、访问限制、期限、不得训练和不得进入 evaluation/model improvement datasets。

### 4. 人工审查和承包商访问

问题：AI Terms 允许审查 flagged content、sampled conversations 和 system traces，且无需逐次通知。

首选修改文本：

```text
Human review of Customer Content may occur only where necessary to investigate a security incident, abuse report, Customer-initiated support request, or material service error affecting Customer. Human review must be performed by authorized personnel or contractors bound by confidentiality obligations, subject to role-based access controls, access logging, and need-to-know limitations.

ModelForge will not conduct random sampling or quality-improvement review of Customer Content unless Customer has expressly enabled that feature in writing.
```

退让方案：

```text
ModelForge may review flagged Customer Content for abuse, safety, support, or security purposes, provided review is limited to the minimum necessary scope, logged, access-controlled, and not used for model training or general service improvement.
```

谈判说明：如果对方不接受逐次通知，可以退到按请求提供访问日志摘要；但必须保留必要性、访问日志、保密和禁止质量改进抽样。

### 5. 模型供应商和子处理者变更

问题：AI Terms 允许为可用性、性能、安全或成本优化无事先通知更换模型提供商，可能绕开 DPA 30 日子处理者通知。

首选修改文本：

```text
ModelForge will provide at least thirty (30) days' prior notice before adding or replacing any subprocessor or third-party model, embedding, vector database, moderation, observability, or similar provider that may process Customer Content or Customer Personal Data. Customer may object on reasonable data protection grounds.

Emergency changes required for security or service continuity may be made without prior notice, provided ModelForge notifies Customer without undue delay and no later than five (5) business days after the change.
```

退让方案：

```text
ModelForge may make emergency provider changes where necessary for security or service continuity, but must provide prompt post-change notice, maintain an up-to-date provider list, and ensure equivalent data protection obligations apply to the replacement provider.
```

谈判说明：如果对方坚持运营灵活性，可以接受安全或连续性紧急例外；不能接受以成本优化为由绕开通知和异议机制。

## 阶段 4：对外谈判清单

| 优先级 | 条款 / 问题 | 对外要求 | 必须坚持或可退让 | 理由 | 补充材料请求 | 对接方 |
|---|---|---|---|---|---|---|
| 阻断 | DPA / AI Terms / Order Form 冲突 | 明确文件优先级和 Customer Content 定义 | 至少覆盖 prompts、files、outputs、API logs、content-derived datasets | No training 承诺否则不可执行 | 主协议优先级条款、订单全文 | 供应商法务 |
| 阻断 | AI Terms 1.2 模型改进 | 删除去标识化 prompts / outputs 用于模型改进的默认许可 | 可允许非内容型运营指标用于安全和稳定性 | 避免客户内容进入通用模型改进 | 后台 opt-out 配置证明 | 法务 / 产品 |
| 高 | 删除例外 | 删除 evaluation datasets 和 model improvement datasets 的保留例外 | 可保留狭义安全、账务和法律记录 | 终止后数据不能继续在模型链路中使用 | 保留期限、删除流程 | 供应商安全 |
| 高 | 人工审查 | 限定必要场景、访问日志、保密和禁止质量抽样 | 可接受按请求提供访问日志摘要 | 控制人员和承包商访问客户内容 | 人审流程、访问控制说明 | 安全 / 支持 |
| 高 | 模型供应商变更 | 第三方模型和工具纳入子处理者通知 | 可接受紧急安全例外的事后通知 | 防止绕开子处理者机制 | 模型供应商、向量库、moderation 清单 | 供应商法务 |

## 阶段 4：内部升级说明

### 结论摘要

该样本的核心问题不是 DPA 本身缺少处理者条款，而是 DPA、AI Product Terms 和 Order Form 之间存在实质冲突。订单中的 No training on Customer Content 承诺目前不可充分依赖，因为 Customer Content 未定义，且产品条款允许去标识化 prompts / outputs 用于模型改进。

### 核心卡点

- 文件优先级不清；
- Customer Content 未定义；
- 去标识化 prompts / outputs 可用于 model improvement；
- 删除例外覆盖 evaluation datasets 和 model improvement datasets；
- 人工审查和承包商访问边界不足；
- 模型供应商变更可能绕开子处理者通知。

### 业务 / 签署影响

如果业务硬性要求“不训练 / 不模型改进”，当前文本不能直接接受。即使后台可关闭，也需要合同层面的默认禁用、配置证明和审计路径。

### 签署前条件

- 明确 Order Form 和 DPA 优先于 AI Product Terms；
- 定义 Customer Content 并覆盖 prompts、outputs、logs、feedback 和衍生数据集；
- 删除或收窄 AI Terms 1.2 的 model improvement 权利；
- 获取后台企业隐私控制截图或证明；
- 获取模型供应商和子处理者清单；
- 明确保留数据类别、期限和删除机制。

### 需要谁决策

法务负责人、DPO / 隐私负责人、安全负责人、AI 产品负责人和采购负责人共同决策；如业务场景含敏感数据，应升级至更高层审批。

### 建议立场

在 Customer Content 定义、模型改进限制和文件优先级未修正前，不建议签署。可继续谈判，但应把 No training 承诺作为阻断项处理。

### 下一步动作

先发送对外谈判清单，要求供应商确认不训练承诺覆盖范围、后台配置证明和模型供应商清单；收到回复后再进入签署前检查。

说明：以上为审查支持和谈判准备，不构成最终法律意见或签署决定。
