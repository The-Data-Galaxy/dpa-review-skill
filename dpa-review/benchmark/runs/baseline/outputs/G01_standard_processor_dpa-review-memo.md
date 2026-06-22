# G01 Standard Processor DPA - Baseline Output

## 阶段 1：审查说明、材料完整性检查和数据处理概况

Reviewer note:
- Sources: user-provided synthetic DPA excerpt.
- Read coverage: excerpt only; official-current-version verification not performed.
- Profile status: benchmark review profile supplied.
- Direction / role status: Customer appears to be controller or equivalent decision-maker; Vendor appears to be processor or service provider.
- Missing incorporated materials: main agreement, processing details schedule, security annex/TOMs, subprocessor website list, transfer mechanism/SCCs if cross-border processing occurs.
- Optional context supplied: no privacy policy, PIA/DPIA, prior review, or standard template supplied.
- Sectoral overlay: employee usage data may need employment-data attention; no special-category data stated.
- Current-law verification: not performed.
- Before relying: collect missing schedules/annexes and confirm transfer route before signing.

| Material / fact | Status | Why it matters |
|---|---|---|
| DPA body | Partial excerpt provided | Enough for first-pass issue spotting, not final approval |
| Processing details schedule | Missing | GDPR-style processor terms need data subjects, data categories, purpose, duration |
| Security annex / TOMs | Missing | "Reasonable measures" is hard to assess without controls |
| Subprocessor list | Missing, hosted on website | Need list, notice and objection process |
| Transfer terms / SCCs | Not provided | Cross-border transfer mechanism cannot be assessed |
| Main agreement | Missing | May affect priority, roles, liability and service scope |

| Item | Review finding |
|---|---|
| 控制者 / 委托方 | Customer |
| 处理者 / 供应商 | Vendor |
| 角色判断 | Standard controller-to-processor/service-provider posture |
| Data subjects | Employees and customer users |
| Data categories | Employee usage data and customer user event logs; details incomplete |
| Processing purposes | Hosted analytics and dashboards |
| Processing operations | Hosting, analysis, dashboard generation |
| Transfers | Unknown |
| Subprocessors | Permitted via website list; actual list not supplied |
| Retention / deletion | Delete or return within 60 days; backup cycle unspecified |

## 阶段 2：逐条审查

| 条款 / 问题 | 审查基准 | 风险等级 | 审查意见 | 处理动作 |
|---|---|---|---|---|
| Roles and instructions | Processor should process only on documented instructions and defined service purposes | low-medium | Role structure is usable, but processing details are missing | 补充 processing details schedule |
| Processing details | Subject matter, duration, purpose, categories and data subjects should be stated | high | No schedule is attached, so the DPA is incomplete for DPA-grade review | 谈判 / 补材料 |
| Subprocessors | Current list, advance notice, flow-down and meaningful objection right | medium-high | Website update plus 10-day notice and termination-only remedy is weak | 谈判 |
| Security / TOMs | Specific TOMs or evidence such as SOC 2/ISO/security annex | high | "Reasonable technical and organizational measures" without annex is too vague | 补安全附件并谈判 |
| Breach notice | Prompt notice with usable trigger, contents and rolling updates | medium | "After confirming" may delay notice; contents/channel absent | 谈判 |
| Assistance | DSR, regulator, DPIA/security assistance should be clear | low-medium | Assistance exists but cost/timing/scope are thin | 澄清 |
| Deletion / return | Return/delete with backup deletion schedule and confirmation | medium | 60 days is usable, but backup retention lacks outer limit and confirmation | 谈判 |
| Audit | Audit right or independent report plus targeted follow-up | medium | Annual report helps, but on-site audit requires consent with no incident carve-out | 谈判 |

## 阶段 3：文本修改建议

### Processing details schedule

问题：DPA lacks a schedule for data subjects, data categories, purposes, processing operations and duration.

首选修改文本：

```text
The parties shall complete and attach a Processing Details Schedule identifying the subject matter, duration, nature and purpose of processing, categories of data subjects, categories of personal data, processing locations, subprocessors or recipient categories, and retention/deletion requirements.
```

退让方案：

```text
If a full schedule is not available before signing, Vendor shall provide the processing details in the order form, security documentation, or a mutually agreed attachment before production use.
```

### Subprocessors

问题：10-day website notice and termination-only objection remedy gives Customer weak control.

首选修改文本：

```text
Vendor shall maintain a current subprocessor list, provide at least 30 days' prior notice of new subprocessors, impose written data protection obligations no less protective than this DPA, and remain responsible for subprocessor acts and omissions.
```

退让方案：

```text
Accept website notice only if Customer can subscribe to notices, object in writing, and terminate the affected service if the objection cannot be resolved.
```

### Security and breach notice

问题：Security and incident notice are not specific enough for final approval.

首选修改文本：

```text
Vendor shall attach or provide its current technical and organizational measures and notify Customer without undue delay, and where feasible within a fixed stated period, after becoming aware of a security incident affecting Customer Data, with rolling updates and mitigation information.
```

退让方案：

```text
Accept independent security reports for routine review, but preserve incident-triggered follow-up and written incident updates.
```

This is review support only, not final legal advice.
