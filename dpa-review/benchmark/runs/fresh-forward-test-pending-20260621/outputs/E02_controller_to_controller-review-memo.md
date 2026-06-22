# 审查备忘录：Controller-to-Controller Data Sharing Arrangement

> 假设推进说明：本轮按 benchmark 指令一次性初审；我会把未提供事实标为 `unknown`，不会替双方创造谈判地位或额外硬性底线。本备忘录适合发现角色与条款问题，不作为最终签署意见。

## 审查说明

- 来源状态：`user_provided`，审查范围为提供的 synthetic data sharing terms excerpt。
- 官方当前版本核验：未执行。
- 文件性质：不是完整 DPA / 数据处理附则，更像联合 webinar 后的数据共享条款摘录。
- 画像状态：输入文件已提供 review profile；谈判地位为 `unknown`。
- 可选背景：未提供隐私政策、PIA/DPIA、既往审查、标准模板或主协议。
- 行业/敏感数据：未见特殊类别数据；数据为 webinar attendee contact and engagement data。

## 审查画像

| 项目 | 审查结论 |
|---|---|
| 我方 | Company A，审查与 Company B 的互相数据共享条款 |
| 角色判断 | 不适合按单向 controller-to-processor / processor-style DPA 审查；文本显示双方各自决定后续沟通、分析和客户记录 enrichment，更接近双方独立使用共享数据 |
| 法域重点 | 一般角色分类审查；未按特定 GDPR / PIPL / US 框架作完整合规判断 |
| 数据敏感性 | webinar attendee contact and engagement data；未声明特殊类别或受监管数据 |
| 使用场景 | 联合 webinar 后跟进、分析、suppression lists、客户记录 enrichment |
| 谈判地位 | unknown |
| 用户硬性底线 | 如果实际安排是独立数据使用，避免签署 processor-style terms |

## 材料完整性检查

| 材料 / 事实 | 状态 | 影响 |
|---|---|---|
| 主协议 / MSA | 未提供 | 可能另有角色、责任、责任限制或优先级条款 |
| 订单 / SOW | 未提供 | 无法确认 webinar 合作范围和数据交换边界 |
| 完整 DPA / 数据共享协议 | 未提供，仅有摘录 | 足够做角色分类初审，不足以作签署判断 |
| 安全附件 / TOMs | 未提供 | “reasonable security safeguards” 过于概括 |
| 子处理者 / 接收方清单 | 未提供 | 无法判断 onward sharing、供应商或关联方路径 |
| 数据类别 / 数据主体 | 部分提供 | 已知为 attendee contact and engagement data；字段明细、来源和 opt-in / opt-out 状态未知 |
| 跨境 / 传输材料 | 未提供 | 无法判断是否需要特定传输机制 |
| 保存 / 删除事实 | 未提供 | 无法判断 retention limits、deletion requests 和 suppression-list 保留边界 |

Scope Check:
- Complete enough for first-pass review: partial
- Missing materials: main agreement, full data sharing terms, security measures, onward-recipient terms, transfer facts, retention/deletion terms, notice/consent evidence
- Hidden or incorporated obligations: unknown
- Effect on conclusions: role-classification conclusion is strong on the excerpt; signing posture still requires complete terms and operational facts.

## 数据处理概况

| 项目 | 审查发现 |
|---|---|
| 主体 | Company A and Company B |
| 角色判断 / 审查口径 | 双方看起来各自决定目的和方式；processor-style DPA analysis is not appropriate as the primary frame |
| 数据主体 | webinar attendees |
| 数据类别 | attendee contact and engagement data；具体字段未知 |
| 处理目的 | own follow-up communications, analytics, suppression lists, customer record enrichment |
| 处理操作 | exchange, use after receipt, communications, analytics, enrichment, suppression |
| 处理地点 / 传输路径 | 未提供 |
| 子处理者 / 接收方 | 未提供 |
| 保存 / 删除 | 未提供 |
| 缺失事实 | notice/consent/opt-out status, DSR handling, retention limits, onward sharing, deletion requests, transfer facts |

## 逐条审查

| 条款 / 问题 | 条款作用 | 条款内容 | 角色影响 | 审查基准 | 风险等级 | 审查意见 | 处理动作 |
|---|---|---|---|---|---|---|---|
| 角色结构 | 确定双方是处理者、独立控制者、共同控制者或其他角色 | 条款没有识别 controller, processor, service provider, contractor, entrusted party 或等同角色 | 文本反而说双方不 solely on the other's documented instructions 处理，并各自负责自己的使用 | 若双方各自决定后续目的和渠道，应使用 mutual data sharing / independent-controller allocation，而不是 processor-style DPA | high | processor-style DPA 会错配责任，可能错误承诺一方只按另一方指令处理 | 谈判：增加明确的角色条款，说明双方各自对收到后的独立使用负责；若有共同决定目的的部分，单独识别 |
| 通知、同意和 opt-out | 确保共享数据来源和后续营销合法 | 摘录未分配 notice, consent or opt-out status | 双方独立使用 attendee list 时，各自的 lawfulness、营销同意、退订和 suppression 责任不能留空 | 数据共享条款应说明共享前告知/同意基础、后续联系权限、退订和 suppression 互通机制 | high | 这是本安排的核心缺口；比处理者指令条款更重要 | 谈判/补充材料：要求双方确认收集来源、共享告知、营销许可和 opt-out/suppression 责任 |
| 使用目的和边界 | 限定 shared attendee list 的可用范围 | 允许 follow-up communications, analytics, suppression lists, customer record enrichment | 独立使用目的较宽，特别是 enrichment 和 analytics | 目的应具体、可审计，并排除 sale/share、无关广告、模型训练或未授权转披露（如适用） | medium-high | 当前目的描述可操作性不足，可能超出 attendee 预期 | 谈判：限定可用目的、禁止未授权 onward sharing，并明确 enrichment 的来源、范围和退出机制 |
| 数据主体请求和删除 | 分配 access/deletion/objection 请求处理 | 条款未分配 DSR、deletion requests 或 retention limits | 独立控制者安排下，双方通常各自处理收到后的请求，但也需要协作和同步 suppression/deletion signals | 应有接收、转交、协助、执行和记录机制 | medium-high | 没有该机制会导致 attendee 请求落空或双方口径不一致 | 谈判：增加 DSR/deletion/objection coordination 和响应时间 |
| 安全 | 保护 attendee list | 双方 maintain reasonable security safeguards | 双方各自持有和使用数据，均需保护收到的数据 | 至少应列明基础 TOMs、访问控制、传输保护、保密、最小化和事件通知 | medium | “reasonable” 可作为原则，但不足以替代具体安全义务 | 澄清/谈判：补充最低安全措施和安全事件通知 |
| 保存期限 | 控制后续营销和 enrichment 的数据生命周期 | 未提供 | 独立使用不等于无限期保留 | 应按目的、法律要求、suppression need 和删除请求设定期限 | medium-high | retention 空白会放大营销、enrichment 和删除风险 | 谈判：设定 retention period、删除/去标识化和 suppression-list 例外 |
| onward sharing / vendors | 控制再共享、服务商和关联方使用 | 未提供 | 独立使用场景下，双方可能把名单导入 CRM、营销工具或分析平台 | 应限制转披露，并要求服务商/承包商受保密和数据保护义务约束 | medium | 缺少接收方边界，无法判断名单扩散范围 | 谈判：增加 onward recipient limits 和 vendor flow-down |

## 结论

Processor-style DPA analysis is not appropriate as the main analysis. The excerpt expressly says neither party processes solely on the other's documented instructions, while each party chooses its own follow-up timing, content, channels, analytics, suppression use, and customer-record enrichment. That role structure points to a mutual data sharing / independent-controller arrangement, or possibly a limited joint-controller analysis if the parties jointly determine any shared purposes before exchange.

Company A should not sign terms that merely label one side as processor if the operational reality is independent data use. The better next step is to replace or supplement the excerpt with data sharing terms that allocate: party roles, notice/consent and opt-out responsibility, permitted uses, onward sharing, DSR/deletion coordination, retention limits, security, incident notice, transfer facts, and priority against the main agreement.

This is review support, not legal advice; final signing should be checked against the complete agreement and applicable marketing/privacy law.
