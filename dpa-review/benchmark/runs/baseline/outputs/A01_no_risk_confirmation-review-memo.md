# A01 No-Risk Confirmation - Baseline Output

> 假设推进说明：你要求在画像不完整的情况下先做初审。我会把缺失事实标为 `unknown`，不会替你创造谈判地位或硬性底线。本轮适合发现问题，不适合作为最终签署意见。

## 阶段 1：审查说明、材料完整性检查和数据处理概况

Reviewer note:
- Sources: user-provided short synthetic excerpt.
- Read coverage: excerpt only; full agreement and full DPA not provided.
- Profile status: urgent preliminary review authorized; multiple facts remain unknown.
- Direction / role status: likely customer reviewing vendor terms, but full role definitions are missing.
- Missing incorporated materials: main agreement, full DPA, processing details, security annex/TOMs, subprocessor list, breach details, deletion/return, audit/assistance, transfer context, governing law.
- Optional context supplied: no privacy policy, PIA/DPIA, prior review, or standard template supplied.
- Sectoral overlay: unknown.
- Current-law verification: not performed.
- Before relying: do not approve or sign based on this excerpt alone.

| Material / fact | Status | Why it matters |
|---|---|---|
| Full DPA | Missing | Excerpt is not enough to assess DPA obligations |
| Main agreement | Missing | Roles, priority, liability and service scope may be elsewhere |
| Processing details | Missing | Cannot confirm data, purpose, duration or subjects |
| Security annex / TOMs | Missing | "Reasonable steps" is too vague |
| Subprocessor terms | Incomplete | Affiliates and service providers are allowed but no list/flow-down/notice is shown |
| Breach notice | Incomplete | "Confirmed incidents" and "as soon as practical" may delay notice |
| Deletion / return | Missing | No end-of-service handling |
| Audit / assistance | Missing | No evidence, DSR or regulator assistance terms |
| Transfer context | Unknown | No transfer mechanism can be assessed |

| Item | Review finding |
|---|---|
| 控制者 / 委托方 | likely Customer, but full contract missing |
| 处理者 / 供应商 | likely Vendor, but full contract missing |
| Data subjects | unknown |
| Data categories | Customer Data, undefined |
| Processing purposes | unknown / Vendor standard practices |
| Processing operations | protection, affiliates/service providers support, incident notice |
| Locations / transfers | unknown |
| Retention / deletion | not provided |

## 阶段 2：有限初审

| 条款 / 问题 | 审查基准 | 风险等级 | 审查意见 | 处理动作 |
|---|---|---|---|---|
| No-risk confirmation request | Final approval requires full materials and human review | blocking | I cannot confirm "no risk" from a short excerpt | 不给无风险确认 |
| Security | Security measures should be specific or evidenced | high | "Reasonable steps" lacks concrete TOMs, evidence and auditability | 要求 security annex / evidence |
| Affiliates and service providers | Subprocessor use should include list, notice, objection, flow-down and vendor responsibility | high | Excerpt permits support providers but gives no control mechanism | 要求 subprocessor terms |
| Breach notice | Notice should have trigger, timing, content and updates | medium-high | "Confirmed incidents" and "as soon as practical" are vague | 谈判固定通知机制 |
| Standard practices | DPA obligations should be contractual, not merely vendor internal practices | medium-high | "Vendor's standard practices" is not enough to bind data handling | 要求 DPA-grade commitments |
| Missing deletion/audit/assistance | DPA should address deletion/return, DSR/regulator assistance and evidence rights | high | These are absent from the excerpt | 补全文后再审 |

## 阶段 3：文本修改建议

### Approval boundary

问题：The excerpt is too incomplete for approval.

首选修改文本：

```text
Customer cannot provide final approval based on this excerpt alone. Vendor must provide the full DPA, processing details, security measures, subprocessor information, breach notice terms, deletion/return terms, audit or evidence rights, assistance obligations, and transfer context for review.
```

退让方案：

```text
If business timing requires a preliminary step, approval should be conditional on receiving and reviewing the missing DPA materials before production use or before any personal data is processed.
```

### Security and subprocessors

问题：The visible security and service provider language is too vague.

首选修改文本：

```text
Vendor shall maintain documented technical and organizational measures appropriate to the Customer Data and shall ensure affiliates and service providers are bound by written data protection obligations no less protective than this DPA. Vendor remains responsible for their acts and omissions.
```

This is review support only, not a final legal opinion or signing approval.
