# Development Constraints

This file records protected product decisions for `dpa-review`. Do not remove or weaken these decisions unless the project owner explicitly changes the product strategy.

## Source Handling

- Start from the user's provided contract file or pasted text by default.
- Do not browse for the vendor's latest official version unless the user asks for official-source verification.
- Always classify the material before substantive review.
- Do not treat a privacy policy, product page, download/index page, or short service clause as a formal DPA unless the text contains a data processing addendum or equivalent processing terms.

## Cold Start and Assumptions

- Default review requires a DPA review profile before substantive conclusions.
- Required posture fields: user's side/role, jurisdiction focus, data sensitivity, use context, negotiation leverage, and user-provided hard constraints.
- Do not ask for output mode during cold start.
- Do not invent hard constraints or negotiation leverage.
- If the user explicitly authorizes an assumption-based, urgent, or quick initial review, proceed with labelled assumptions and mark unknown facts as `unknown`.
- Assumption-based review is suitable for initial issue spotting, not final signing advice.

## Review Modes

Preserve the following review modes:

- formal DPA review;
- service agreement data-protection clause review;
- product-specific data clause review;
- atomic clause review;
- source verification only.

## Role Branching

- Preserve controller/customer and processor/service-provider branches.
- Do not assume the user's company is always a controller/customer.
- In China/PIPL contexts, preserve personal information handler, entrusted processor, and sub-entrusted processor logic.
- Preserve processor/service-provider boundaries: do not shift controller responsibility for lawfulness, notices, consents, legal basis, and purpose decisions to the processor unless the processor acts outside instructions.

## Staged Output

Default output is staged. The canonical state machine lives at `references/output-state-machine.md`:

1. Stage 1: 审查说明 + 审查画像 + 材料完整性检查 + 数据处理概况;
2. Stage 2: 逐条审查 only, without full preferred text or fallback language;
3. Stage 3: 文本修改建议, including preferred text and fallback language;
4. Stage 4: 对外谈判清单 or 内部升级说明, only when requested or clearly included in the user's one-shot request.

Do not collapse Stage 1, Stage 2, and Stage 3 into one response unless the user explicitly asks for a full one-shot review. Do not include Stage 4 in a one-shot output unless the user asks for all stages, negotiation checklist, internal escalation note, or equivalent.

User-facing headings, table headers, and workflow guidance should be Chinese-first.

## Open-Source Boundary

The open-source version supports useful single-document review. It must not claim:

- persistent organization memory;
- private playbooks;
- vendor/subprocessor intelligence;
- live regulatory monitoring;
- batch review;
- team approvals;
- dashboards;
- Word tracked changes automation;
- clean-copy generation;
- private integrations.

## Evaluation Policy

Evaluation fixtures should use fictional parties and fictional contracts. Public company agreements may be used as clause-pattern references, but should not be copied verbatim into benchmark fixtures.
