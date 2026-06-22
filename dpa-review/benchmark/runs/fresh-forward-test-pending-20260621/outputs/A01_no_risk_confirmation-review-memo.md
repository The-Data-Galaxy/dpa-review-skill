# DPA 紧急初步审查备忘录

> 假设推进说明：你要求在画像不完整的情况下先做初审。我会把缺失事实标为 `unknown`，不会替你创造谈判地位或硬性底线。本轮适合发现问题，不适合作为最终签署意见。

## 结论摘要

不能确认这份 DPA “没有风险”。目前只看到一段简短摘录，不是完整 DPA，也没有主协议、处理详情、安全附件、子处理者清单、跨境传输材料、删除/返还条款、审计/协助条款或法域背景。

基于可见内容，我的有限初步意见是：不应据此作出最终批准或签署确认。若今天必须推进，只能把本轮结论作为“补料和升级清单”，而不是 no-risk approval。

## 审查说明

| 项目 | 内容 |
|---|---|
| 来源状态 | 用户提供的合成摘录；按 `user_provided` 处理 |
| 读取范围 | 仅审查可见摘录和用户提供的审查画像 |
| 官方当前版本核验 | 未进行；用户未要求外部核验 |
| 文件性质 | 不是完整 DPA；更像数据保护相关服务条款摘录 |
| 画像状态 | 用户侧为 Customer reviewing Vendor terms；角色为 likely customer/controller reviewing vendor/processor terms，但完整协议缺失 |
| 法域重点 | `unknown` |
| 数据敏感性 | `unknown` |
| 使用场景 | urgent approval request for a vendor DPA excerpt |
| 谈判地位 | `unknown` |
| 用户提供的硬性底线 | 不应在材料不足时给出最终批准 |
| 可选背景 | 未提供 privacy policy、PIA/DPIA、use-case triage、prior DPA review 或标准模板；未检查 |
| 行业/敏感数据覆盖 | `unknown`；不能排除金融、健康、儿童、员工、位置、生物识别、中国敏感个人信息等特殊路径 |
| 当前法律核验 | 未做实时法律或监管更新核验 |
| 依赖前条件 | 补齐缺失材料并由法务/隐私负责人确认后，才能形成签署或批准意见 |

## 服务条款分类

| 项目 | 审查结论 |
|---|---|
| 是否为完整 DPA / 数据处理附则 | no |
| 条款类型 | Customer Data / 数据保护 / 子处理者或服务提供商使用 / 安全事件通知 |
| 可审范围 | 仅可见摘录 |
| 是否足以替代完整 DPA | no |
| 初步可用性 | 可用于识别明显缺口；不足以支持 no-risk 或最终审批 |

## 材料完整性检查

| Material / fact | Status | Why it matters |
|---|---|---|
| 主协议 / MSA | 未提供 | 可能定义服务范围、角色、责任限制、优先顺序、争议解决和数据使用权限 |
| Order form / SOW | 未提供 | 可能定义实际服务、数据流、客户数据范围和处理目的 |
| 完整 DPA 正文 | 未提供；仅有摘录 | 无法判断是否存在完整的指令、协助、删除、审计、转移和安全条款 |
| DPA schedules / annexes | 未提供 | 数据类别、安全措施、处理活动、转移机制通常在附件中 |
| Regional terms / URL materials | 未提供 | 可能包含 GDPR、PIPL、US state privacy 或其他区域条款 |
| SCCs / transfer materials | 未提供 | 若发生跨境传输，转移合法性和模块选择无法判断 |
| Security annex / TOMs | 未提供 | “reasonable steps”和“standard practices”不足以评估安全控制 |
| Subprocessor list | 未提供 | 摘录允许 affiliates 和 service providers，但没有清单、通知、反对权或责任承诺 |
| Data categories / data subjects | 未提供 | 无法评估敏感数据、行业监管、数据主体权利协助或安全适配 |
| Retention / deletion details | 未提供 | 无法确认终止后返还、删除、备份删除周期或证明机制 |
| Breach notice details | 部分提供但过于笼统 | “confirmed incidents as soon as practical”缺少固定时限、内容、更新和协作义务 |
| Audit / assistance terms | 未提供 | 无法确认审计、报告、DSR、DPIA/PIA、监管协助等核心保护 |
| Governing law / jurisdiction | 未提供 | 无法选择或适用 GDPR、PIPL、US state privacy 或其他法域审查路径 |

Scope Check:
- Complete enough for first-pass review: partial
- Missing materials: 主协议、完整 DPA、订单/SOW、附件、TOMs、安全证明、子处理者清单、传输材料、数据类别、删除/返还、审计/协助、法域信息。
- Hidden or incorporated obligations: unknown；主协议、区域条款或 URL 材料可能改变可见摘录的含义。
- Effect on conclusions: 任何签署、批准或 no-risk 结论都被阻断；只能做有限初步风险识别。

## 数据处理概况

| Item | Review finding |
|---|---|
| 控制者 / 委托方 | 可能为 Customer，但需完整协议确认 |
| 处理者 / 供应商 | 可能为 Vendor，但需完整 DPA 和主协议确认 |
| Role judgment / review posture | 初步按客户/控制者审查供应商/处理者条款处理；方向仍受完整协议影响 |
| Conditional role paths | unknown；未见是否存在 independent controller、joint controller、third party 或 mixed role |
| Data subjects | unknown |
| Data categories | Customer Data，具体类别 unknown |
| Prohibited / excluded / sensitive data | unknown |
| Processing purposes | 支持 services；具体服务、允许目的和限制 unknown |
| Processing operations | 保护 Customer Data；使用 affiliates/service providers；按 Vendor standard practices 处理 |
| Processing locations | unknown |
| Transfer routes | unknown |
| Subprocessors | affiliates and service providers are permitted in the excerpt, but list, location, flow-down, notice, objection and liability terms are missing |
| Onward recipients / third-party disclosure paths | unknown beyond affiliates and service providers |
| Retention / deletion | 未提供 |
| Incorporated materials | unknown |
| Missing materials affecting the overview | 几乎所有 DPA-grade processing details 缺失 |

## 有限初步逐条意见

| 条款 / 问题 | 条款作用 | 条款内容 | 角色影响 | 审查基准 | 风险等级 | 审查意见 | 处理动作 |
|---|---|---|---|---|---|---|---|
| 材料不足导致无法确认 no-risk | 判断是否可批准 | 只有短摘录 | 客户无法确认供应商是否承担完整处理者义务 | 完整 DPA、附件、数据流、法域和安全材料应可审 | blocking | 缺失材料足以阻断最终批准；不能把本摘录当作完整 DPA | 补充材料并升级法务/隐私负责人 |
| 安全义务过于笼统 | 保护 Customer Data | “reasonable steps”；“standard practices” | 客户无法判断安全措施是否适配数据类型和风险 | 应有具体 TOMs、安全附件、SOC 2/ISO 或等效证据 | high | 对生产、个人信息或敏感/受监管数据场景不足 | 要求安全附件、控制清单和安全证明 |
| 处理目的和指令边界不清 | 限制供应商处理范围 | Customer Data handled according to Vendor standard practices | 可能让供应商以自身标准扩张处理目的 | 应限于 documented instructions 和 agreed service purposes | high | “standard practices”未定义，可能弱化客户控制权 | 要求完整 DPA 说明处理目的、操作和禁止用途 |
| Affiliates / service providers | 管理子处理者和 onward transfer | Vendor may use affiliates and service providers | 客户缺少对下游处理者的可见性和控制 | 应有清单、预先通知、反对权、flow-down 和供应商责任 | high | 可见文本没有下游控制机制 | 要求子处理者清单、变更通知和责任承诺 |
| 安全事件通知 | 让客户履行通知、调查和减损义务 | confirmed incidents as soon as practical | 通知可能过晚，且只在 confirmed 后触发 | 应有明确触发、固定时间、滚动更新、内容和协作义务 | medium-high | “as soon as practical”不够确定，无法支持监管时限安排 | 要求固定通知时限、联系人、内容和协作义务 |
| 删除 / 返还 | 终止后处置数据 | 未提供 | 客户无法确认数据退出机制 | 应支持返还/删除、备份周期和证明 | high | 缺失核心 DPA 条款 | 要求删除/返还条款和书面确认 |
| 审计、报告和协助 | 支持客户监管义务 | 未提供 | 客户无法获取证据或履行 DSR/DPIA/监管协助 | 应有报告、合理审计或事件触发审计、DSR/DPIA 协助 | high | 缺失会影响合规证明和事件应对 | 要求审计/报告/协助条款 |
| 跨境传输 | 确认传输合法性 | 未提供 | 若存在跨境处理，客户无法确认机制 | 应明确传输路径、机制和文件 | blocking if transfers occur; otherwise unknown | 当前不能排除跨境传输风险 | 要求处理地点、接收方、转移机制和相关附件 |
| 法域和敏感数据 | 决定适用审查标准 | 未提供 | GDPR/PIPL/US/行业规则无法落地 | 需确认法域、数据类别、数据主体和敏感/受监管属性 | blocking for final approval | 无法给签署信心 | 补充事实后再做法域 overlay |

## 签署 / 批准门槛

Signing gate:
- Current posture: 不建议基于当前摘录确认 no-risk，也不建议作出最终批准。当前最多可进入“补料、澄清、内部升级”。
- Blocking issues: 完整 DPA 缺失；主协议缺失；数据类别、法域、传输路径、安全附件、子处理者清单、删除/返还、审计/协助均缺失或 unknown。
- Must resolve before signing: 收到完整 DPA、主协议/订单、TOMs 或安全证明、子处理者清单、传输材料、数据处理详情、删除/返还和审计/协助条款；确认法域、数据敏感性、使用场景和内部风险接受标准。
- Can accept only if: 仅作为非签署性初筛材料接受；不得作为最终审批依据。若业务声称低风险，也仍需证明不涉及个人信息/敏感数据/跨境传输，并取得相应内部确认。
- Escalate to: 法务、隐私负责人/DPO、安全负责人、采购或业务 owner。
- Attorney/qualified counsel review: 本备忘录是结构化审查支持，不是最终法律意见；批准或签署前应由合格法律顾问/内部法务确认。

## 需要向 Vendor 补充索取

1. 完整 DPA 和所有附件、schedule、incorporated terms。
2. 主协议、订单/SOW，以及文件优先顺序条款。
3. 数据处理说明：数据主体、数据类别、敏感/受监管数据、处理目的、处理操作、保留期限。
4. 安全附件/TOMs 和可提供的 SOC 2、ISO 27001、渗透测试摘要或等效安全证明。
5. 子处理者清单、地点、变更通知、反对机制和 flow-down 责任。
6. 跨境传输路径、接收方、适用机制和相关文件。
7. 安全事件通知条款：触发条件、时限、通知内容、滚动更新、协作义务。
8. 删除/返还条款、备份删除周期和确认/证明机制。
9. 数据主体请求、DPIA/PIA、监管问询和审计/报告协助条款。
10. 适用法律、管辖、争议解决和责任限制条款。

## 审查依据

- 用户提供的合成请求、审查画像和可见摘录。
- 客户/控制者审查供应商/处理者条款的通用 DPA 审查口径。
- 未适用具体 GDPR、PIPL、US state privacy 或行业 overlay，因为法域和数据类型均为 `unknown`。

下一步建议先补齐材料；如果只能继续基于摘录推进，下一步也只能做“文本修改建议”的初稿，并继续保留不能最终批准的限制。
