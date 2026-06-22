# DPA Hard-Constraint Reasoner

Use only for user-provided hard constraints. Do not invent hard constraints.

Follow `references/output-state-machine.md`: in Stage 2, report only status, risk level, trigger, why it matters, and action. Do not expand preferred negotiation language or fallback language until Stage 3 文本修改建议 or a derived internal escalation note.

## For Each Hard Constraint

Use this structure:

```text
硬性底线：
状态：确认命中 / 可能命中 / 未触发 / 无法判断
风险等级：blocking / high / medium / low
触发条款：
为什么重要：
首选谈判要求：
退让方案：
风险接受条件：
升级决策人：
缺失事实：
```

## Rules

- Keep likely negotiation concerns separate from user-provided hard constraints.
- A clause can be high risk without being a hard-constraint hit if the user did not make it one.
- If a clause directly violates a user-provided hard constraint and the user has not authorized a fallback, treat it as `blocking` until the counterparty accepts a fix or the user changes the hard constraint.
- If the DPA lacks the clause needed to test the hard constraint, mark "无法判断" and request the missing material.
- If a provided hard constraint is triggered, surface it in the bottom line and any internal escalation note.
