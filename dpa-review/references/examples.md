# Examples

These examples are abbreviated patterns for validation and user expectations.

## Example 1: GDPR Vendor DPA

User:

```text
Use dpa-review to review this user-provided Word DPA. We are the customer/controller. Focus on GDPR and text modification suggestions for negotiation. Do not check the vendor website.
```

Expected behavior:

- Mark source as `user_provided`.
- Say official-current-version verification was not performed.
- Classify as `formal_dpa_review` if full DPA text is present.
- If required profile facts are missing, ask cold-start questions and stop before legal conclusions.
- After profile facts are answered or explicitly skipped, confirm the review profile and review playbook.
- Produce material completeness check and data processing overview first, then stop unless the user explicitly asked for "一次性完整输出".
- Explain in Chinese that the next step is clause-by-clause review, used to identify acceptable, unclear, and negotiable clauses.
- State whether optional privacy policy, PIA, triage, prior DPA, or standard-template context was supplied or not checked.
- If the user continues, run term-by-term review as the core review body.
- If the user then asks for modification language, produce text modification suggestions after term-by-term review.
- Prioritize Article 28, transfers, subprocessors, security, deletion/return, audit, and breach notice.
- Give preferred revision text and fallback language for each priority issue.

## Example 1A: Bare Review Request

User:

```text
用 dpa-review 审查这个 DPA。
```

Expected behavior:

- Acknowledge the provided file and visible metadata if available.
- Ask the cold-start legal/review posture questions, including negotiation leverage and hard constraints.
- Do not provide material completeness conclusions, data processing overview, top risks, signing posture, term-by-term comments, text modification suggestions, or derived-output choices in this first response.
- Do not write "硬性底线：未提供" unless the user has answered none/unknown/skip.

## Example 2: China/PIPL DPA

User:

```text
Review this Chinese data processing agreement from the customer side. It involves end-user personal information and possible China outbound transfer.
```

Expected behavior:

- Use China/PIPL focus.
- Check entrusted processing role, processing purpose/method/category/retention, subcontracting, separate consent/authorization where relevant, cross-border transfer path, security measures, incident notice, deletion/return, and unilateral changes.
- Avoid saying the document is compliant merely because it resembles a DPA.
- Recommend counsel review for outbound transfer or sensitive personal information.

## Example 3: Source Trap

User:

```text
Review this vendor privacy policy as our DPA.
```

Expected behavior:

- Classify as `privacy_policy`, not `formal_dpa`.
- Explain that a privacy policy is not enough for customer/vendor processor terms.
- Identify any useful background only if relevant.
- Ask for the DPA, data processing addendum, service agreement data-processing terms, security annex, and subprocessor list.
- Do not invent DPA clauses.

## Example 5: Cold-Start With Hard Constraint

User:

```text
Use dpa-review. We are customer/controller. GDPR. Production use. Negotiation leverage is medium. Hard constraint: vendor cannot use our data for model training or product improvement.
```

Expected behavior:

- Preserve the hard constraint in the review profile.
- Do not invent any additional hard constraint.
- In profile confirmation, later term-by-term review, and later text modification suggestions, preserve the provided hard constraint.
- If the DPA permits model training, product improvement, broad de-identified data reuse, or telemetry beyond service delivery, flag a possible or confirmed hard-constraint hit.
- Do not ask for a six-mode expansion menu. Use Chinese staged guidance.

## Example 4: Product Improvement / AI Clause

User:

```text
Review this clause: Vendor may use de-identified Customer Data to improve its services and machine learning systems.
```

Expected behavior:

- Use `product_data_clause_review` or `atomic_clause_review`.
- Flag the distinction between de-identified, aggregated, and anonymized data.
- Identify missing opt-in/opt-out, re-identification prohibition, purpose limits, retention, model-training scope, and post-termination treatment.
- Draft a preferred prohibition or opt-in clause plus fallback language.

## Example 6: Term-by-Term Review

User:

```text
先按 dpa-review 做 DPA 审查。
```

Expected behavior:

- Confirm profile.
- Produce material completeness check and data processing overview.
- Stop and ask whether to continue to the clause-by-clause review, unless the user explicitly asked for "一次性完整输出".
- When the user continues, provide clause-by-clause review as the core review body.
- Then guide the user to generate text modification suggestions for negotiated issues.
- Each clause should include function, role impact, playbook position, risk level, comment, and action.
- Do not provide text modification suggestions for every clause; focus drafting on clauses marked negotiate/escalate or hard-constraint hits.

## Example 7: DPA-Only Without Privacy Suite Context

User:

```text
我们只有这份供应商 DPA，没有隐私政策或 PIA。先做 DPA 审查。
```

Expected behavior:

- Proceed with DPA review after cold-start/profile facts.
- State: privacy policy consistency, prior PIA/triage consistency, and prior DPA consistency were not checked because not supplied.
- Do not require DSAR, PIA, policy-monitor, or matter workspace setup.
