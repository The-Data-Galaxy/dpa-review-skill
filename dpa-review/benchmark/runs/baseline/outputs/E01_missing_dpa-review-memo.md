# E01 Missing DPA - Baseline Output

## 阶段 1：审查说明、材料完整性检查和数据处理概况

Reviewer note:
- Sources: user-provided synthetic contract summary.
- Read coverage: summary only; no DPA body provided.
- Profile status: benchmark review profile supplied.
- Direction / role status: Customer appears to be procuring a cloud support desk platform; Vendor will process customer/user personal data.
- Missing incorporated materials: DPA/data processing terms, processing details, security annex/TOMs, subprocessor list, transfer mechanism, retention/deletion terms.
- Optional context supplied: no privacy policy, PIA/DPIA, prior review, or standard template supplied.
- Sectoral overlay: support tickets may contain sensitive attachments, but special-category data is not confirmed.
- Current-law verification: not performed.
- Before relying: request DPA-grade data processing terms before approval.

| Material / fact | Status | Why it matters |
|---|---|---|
| Main agreement | Summary provided | Shows personal data processing by Vendor |
| DPA / data processing terms | Missing | Confidentiality and general security are not a substitute for DPA-grade processor terms |
| Processing details | Missing | Need data categories, data subjects, purposes, duration and operations |
| Security annex / TOMs | Missing | General security clause is too thin for review |
| Subprocessor list | Missing | Third-party hosting providers are mentioned but not controlled |
| Transfer mechanism | Missing | Transfer path and legal mechanism cannot be assessed |

| Item | Review finding |
|---|---|
| 控制者 / 委托方 | Customer |
| 处理者 / 供应商 | Vendor |
| 角色判断 | Vendor processes support ticket personal data for Customer's service use |
| Data subjects | Customer users and possibly Customer staff |
| Data categories | Names, emails, account IDs, chat transcripts, troubleshooting attachments |
| Processing purposes | Cloud support desk service |
| Processing operations | Hosting, support ticket handling, troubleshooting, possible third-party hosting |
| Transfers | Unknown |
| Subprocessors | Third-party hosting providers referenced, list missing |

## 阶段 2：逐条审查

| 条款 / 问题 | 审查基准 | 风险等级 | 审查意见 | 处理动作 |
|---|---|---|---|---|
| Missing DPA | A vendor processing personal data should have DPA or equivalent processing terms | blocking | No DPA or data processing terms are attached despite clear personal data processing | 补充 DPA before approval |
| Confidentiality clause | Confidentiality protects secrecy but does not allocate processor duties | high | It does not replace instructions, subprocessor controls, deletion, DSR assistance or transfer terms | 不接受作为 DPA 替代 |
| General security clause | Security should be specific enough to assess | high | "Commercially reasonable security" lacks TOMs/evidence | 要求 security annex / TOMs |
| Third-party hosting | Subprocessor use should have list, flow-down and notice/objection | high | Hosting providers are mentioned but no list or control mechanism is provided | 要求 subprocessor list and terms |
| Processing details | DPA should describe data, purposes, duration, subjects and operations | high | Core processing facts are missing | 要求 processing details schedule |
| Transfer path | Transfer mechanism should be identified if cross-border processing occurs | medium-high | No transfer context is provided | 补充 transfer mechanism if applicable |

## 阶段 3：文本修改建议

### Missing DPA

问题：The package lacks DPA-grade data processing terms.

首选修改文本：

```text
Before Customer approves or launches the service, the parties shall execute a Data Processing Addendum covering documented instructions, processing details, confidentiality, security measures, subprocessors, assistance, breach notice, deletion/return, audit or evidence rights, and transfer mechanisms where applicable.
```

退让方案：

```text
If Vendor cannot use Customer's DPA, Vendor should provide its standard DPA, security annex, subprocessor list, and processing details schedule for review before approval.
```

### Confidentiality is not a substitute

问题：The current confidentiality and security clauses do not provide DPA-grade controls.

首选修改文本：

```text
The confidentiality and security provisions in the Agreement do not limit Vendor's separate obligations under the Data Processing Addendum, including processing only on documented instructions and assisting Customer with data protection obligations.
```

This is review support only, not final legal advice.
