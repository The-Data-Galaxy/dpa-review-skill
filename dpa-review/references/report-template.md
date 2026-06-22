# Legacy Report Template

Do not use this as an open-source output mode. `full_report` has been removed from the open-source DPA review menu.

The open-source default is now:

```text
material completeness check
-> data processing overview
-> term-by-term review
-> text modification suggestions
-> optional negotiation checklist or internal escalation note
```

Keep this file only as a legacy reference for report-style wording if needed during development. If the user asks for a full formal report in open-source mode, provide the core review and offer either negotiation checklist or internal escalation note instead.

The old report pattern below is not the default:

```markdown
# [Vendor / Document Name] DPA 审查报告

基于用户提供的 [file name] | 审查日期：[date]

> Reviewer note  
> - Sources: [user-provided / official checked / unclear]
> - Read coverage: [full visible DPA / partial / missing annexes]
> - Profile status: [cold-start answered / assumptions authorized / incomplete]
> - Missing materials: [main agreement, regional terms, SCCs, security annex, subprocessor list, data categories]
> - Optional context: [privacy policy / PIA / triage / prior DPA supplied, or not checked]
> - Sectoral overlay: [none identified / possible / confirmed / unknown]
> - Current-law verification: [performed / not performed / needed before relying]

> 总体结论  
> [One short paragraph: formal DPA or not, whether signable, and the top negotiation priorities.]

## 1. 基本信息

| 项目 | 内容 |
|---|---|
| 文件 | [file name] |
| 来源状态 | 用户提供版本；未进行官网当前最新版核验 / 官方版本已核验 |
| 文件类型 | Formal Data Processing Agreement / service clause / product terms / etc. |
| 审查模式 | GDPR DPA review / China PIPL DPA review / multi-jurisdiction review |
| 角色判断 / 审查口径 | [Natural-language role judgment; do not expose raw internal branch labels] |
| 使用的角色 Playbook | processor/service-provider / controller/customer / mixed / unclear |
| Jurisdiction overlays | GDPR / China-PIPL / US-state-sectoral / none |
| Sectoral overlay | none identified / possible / confirmed / unknown |
| 条件路径 | [If the DPA has alternate paths, describe them naturally as conditional only] |
| 谈判地位 | strong / medium / weak / unknown |
| 硬性底线 | user-provided only / not provided |
| Optional privacy context | supplied / not checked |
| 适用重点 | [Article 28, transfers, subprocessors, security, deletion, breach notice, audit...] |
| 总体结论 | [not sign as-is / negotiate before signing / accept with controls...] |
| 推荐动作 | [recommended_action] |

## 2. 执行摘要

| 风险等级 | 核心问题 | 处理建议 |
|---|---|---|
| 高 | ... | ... |

## 3. 角色、数据和处理目的

| 项目 | 审查结论 |
|---|---|
| Controller | ... |
| Processor | ... |
| 角色判断 / 审查口径 | ... |
| 条件路径 | ... |
| Data subjects | ... |
| Processing purpose | ... |
| Personal data | ... |
| 禁止数据 / 敏感数据 | ... |
| Processing location | ... |
| Subprocessors | ... |
| Retention/deletion | ... |
| Audit | ... |
| Breach notice | ... |

## 4. 问题与谈判优先级

| ID | 条款 | 风险 | 问题 | 谈判目标 |
|---|---|---|---|---|
| DPA-01 | ... | 高 | ... | ... |

## 5. 逐项修改建议

### 5.1 [Issue heading]

问题：[one or two sentences]

首选修改文本：

> [usable clause language]

谈不下来的妥协方案：

> [fallback clause language or fallback position]

## 6. 签署前需补要材料

| 材料 | 用途 |
|---|---|
| ... | ... |

## 7. 最终建议

[Short practical recommendation paragraph.]

## 8. 审查依据

| 依据 | 说明 |
|---|---|
| ... | ... |
```

## Style Rules

- Do not offer `full_report` as an open-source output mode.
- Keep any report-style wording concise and useful for negotiation.
- Prefer tables for comparable review fields and issue priority.
- Use the reviewer note as the single place for sources, read coverage, missing materials, optional context, and current-law caveats.
- Put detailed legal explanation only where it changes signing posture.
- Term-by-term review is now the core review body after material completeness and data processing overview.
- Do not browse official sources by default when the user supplied a Word/PDF contract. Say whether official-current-version verification was performed.
- If privacy policy, PIA, triage, prior DPA, or standard template context is not supplied, say it was not checked. Do not require full privacy-suite context for ordinary DPA review.
- If the document has multiple role paths, describe the role judgment in natural language and treat other paths as conditional. Do not expose raw internal branch labels. Do not mix processor/service-provider analysis with controller/third-party analysis unless the user's facts require mixed-role review.
- If the user says "Company" or "vendor", do not infer controller-like obligations. Check whether the DPA defines that party as Processor, Service Provider, Controller, Third Party, or mixed role.
- Use risk levels that a business user can act on: high, medium-high, medium, low-medium, low.
- For signing-facing outputs, include a short note that the report is review support and should be checked by qualified counsel before execution.
