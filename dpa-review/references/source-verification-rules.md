# Source Verification Rules

## Default Source Posture

For ordinary contract review, assume the user-provided Word/PDF/text is the review source. Do not search the vendor's official website, latest terms page, or download index by default.

When the source is user-provided:

- mark `source_status` as `user_provided`;
- state whether a version/effective date is visible in the document;
- state that official-current-version verification was not performed;
- proceed with the review if the full contractual text appears present.

Only perform external source verification when:

- the user explicitly asks to check the official/latest version;
- the file is visibly incomplete, corrupted, or only an index/download page;
- the legal conclusion depends on whether this is the current binding version;
- the user provides a URL instead of the contract body.

## First Pass Questions

Before substantive review, answer:

- Is the source user-provided, official, or unclear?
- Is the full legal text present?
- Is this a DPA, service agreement clause, product terms page, privacy policy, or download/index page?
- Is there a version date, effective date, or last updated date?
- Are annexes, subprocessors, security terms, or SCCs referenced but missing?

## Routing

- Full DPA body present: use `formal_dpa_review`.
- Only agreement snippets or scattered data terms: use `service_clause_review`.
- Telemetry, AI training, product analytics, de-identified data, or customer content reuse: use `product_data_clause_review`.
- One clause or a small clause set: use `atomic_clause_review`.
- Missing body, download page only, table of contents, marketing page, or privacy policy when user requested DPA: use `source_verification_only`.

## Source Trap Handling

If the source is a privacy policy rather than a DPA, do not force a DPA review. State:

- what document it is;
- why it is not enough for processor/customer DPA review;
- what exact document should be collected next;
- whether any privacy-policy provisions are still useful as background.

If the source is a download/index page, identify the likely target file but do not review the index as if it were the DPA.

If the source is incomplete, provide a partial review only after labeling the limitation clearly.

## Confidence Rules

- `high`: official/current full text, annexes available or clearly irrelevant.
- `medium`: user-provided full text that appears complete, or official text with referenced annexes missing.
- `low`: excerpts only, unclear version, unofficial mirror, or important schedules missing.
