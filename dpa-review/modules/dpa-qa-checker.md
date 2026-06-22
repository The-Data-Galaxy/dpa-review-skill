# DPA QA Checker

Run before delivering any substantive DPA output. Use `references/output-state-machine.md` as the canonical flow. If a check fails, fix the output or stop and ask.

## Checklist

| # | Check | Required behavior |
|---|---|---|
| 1 | Cold-start gate | If profile facts are missing and assumptions were not authorized, ask and stop. |
| 2 | No output mode during cold-start | Do not ask for report/text-modification/term-by-term choice before profile facts. |
| 3 | Source status | State user-provided/official/unclear and whether official-current-version verification was performed. |
| 4 | Material completeness | List missing main agreement, regional terms, SCCs, security annex, subprocessor list, data categories. |
| 5 | Data processing overview | Before term review, text modification suggestions, internal escalation note, negotiation checklist, or signing posture, state roles, data subjects, data categories, purposes, operations, locations/transfers, subprocessors/recipients, retention/deletion, and missing facts. |
| 6 | Direction | State role/direction in natural language; do not expose raw internal branch labels. |
| 7 | Role playbook | Apply processor-side or controller-side playbook before issue spotting. |
| 8 | Jurisdiction overlays | Apply GDPR/China/US overlays where in scope; flag current-law verification needs. |
| 9 | Sectoral overlay | Ask/check regulated data categories or mark unknown. |
| 10 | Hard constraints | Preserve user-provided hard constraints; do not invent; separate likely concerns. |
| 11 | Progressive delivery | Unless the user explicitly asked for "一次性完整输出", stop after 阶段 1, then after 阶段 2, then after 阶段 3. Do not dump material check, data overview, full term review, and text modification suggestions in one response. |
| 12 | Term-by-term core review | Cover each core term and include action per clause before deriving internal escalation note or negotiation checklist. Keep low-risk clauses grouped when needed for readability. |
| 13 | 阶段 2 boundary | 阶段 2 must not include full preferred revision text, fallback language, negotiation checklist, internal escalation note, or headings equivalent to "首选修改文本" / "退让方案". |
| 13A | 阶段 2 next step | After clause-by-clause review, guide only to text modification suggestions. Do not offer internal escalation note or negotiation checklist until after text modifications are produced. |
| 14 | Text modification quality | 阶段 3 must be a text modification package, not a compact summary table. For each negotiated issue, use a separate subsection and include problem, copyable preferred revision text, copyable fallback language or fallback position, and negotiation note explaining what to preserve if the counterparty rejects the preferred language. Prefer surgical edits. Do not promise Word tracked changes or clean copy in open source. |
| 14A | 阶段 3 format | Do not render 阶段 3 as a table by default. Preferred and fallback wording must appear as standalone text blocks or clearly copyable paragraphs. |
| 15 | Blocking issue format | If a `blocking` issue appears, state why it blocks, what is needed to unblock, whether partial review can continue, who must decide, and the recommended next step. |
| 16 | Critical/high/blocking stage discipline | In 阶段 2, identify baseline, clause trigger, business consequence, risk level, review opinion, and action only. Do not include copyable contract wording or drafting alternatives. Put preferred redline, fallback, if-not-accepted position, and owner/escalation details in 阶段 3 文本修改建议. |
| 17 | Derived output gate | If output is negotiation checklist or internal escalation note, confirm it is derived from the staged core review; do not let it skip material completeness, data processing overview, term review, or text modification suggestions. |
| 18 | 阶段 3 派生菜单 | 文本修改建议后，只能提供 对外谈判清单 或 内部升级说明，并用中文说明用途。 |
| 18A | 一次性输出的阶段 4 | 如果用户只要求一次性完整输出，阶段 4 可以只是阶段 3 后的菜单。如果用户要求全部阶段、四阶段、对外谈判清单或内部升级说明，必须生成具体阶段 4 内容，不能只给菜单。 |
| 18B | 内部升级说明质量 | 如果生成内部升级说明，必须是独立的决策级输出，至少覆盖结论摘要、核心卡点、业务/签署影响、签署前条件、需要谁决策、建议立场、下一步动作。不得只有一段摘要。 |
| 18C | 对外清单后续引导 | 如果用户只要求对外谈判清单，不要附带简短内部升级说明；对外谈判清单之后只引导生成内部升级说明。 |
| 19 | Negotiation checklist next step | After 对外谈判清单, guide only to 内部升级说明. Do not offer email drafting, single-clause expansion, high-risk-only expansion, or other default branches. |
| 20 | Chinese-first output | Use Chinese-first user-facing headings, table headers, and next-step guidance. Do not expose internal mode names or unnecessary English to ordinary users. |
| 21 | Privacy-suite optional context | If privacy policy/PIA/triage/prior DPA is not supplied, say not supplied rather than pretending checked. |
| 22 | Signing gate | If user asks whether to sign or execute, distinguish review support from execution decision and list conditions before signing. |
| 23 | Legal boundary | Include non-legal-advice / qualified counsel review note for signing or external negotiation. |
| 24 | Open-source output boundary | Do not offer `full_report`, standalone `missing_info_request`, Word tracked changes, clean copy, batch review, monitoring, dashboards, integrations, or persistent memory as open-source outputs. |

## Output

Do not include this checklist in ordinary user output.

Do not output `QA note` or any internal QA/debug label unless the user explicitly asks for a test diagnostic or skill-debugging report. User-facing limitations must appear only in the reviewer note, material completeness check, assumptions/caveats, signing gate, or missing-material rows in the negotiation checklist.
