# Install dpa-review

Release version: `v0.2.13`

License: Apache-2.0

## Codex Skill Install

Copy the released `dpa-review/` directory into your Codex skills directory:

```text
~/.codex/skills/dpa-review
```

Then restart or refresh Codex so the Skill list reloads.

## Quick Smoke Prompt

Use a user-provided DPA, data processing addendum, or SaaS data-protection clause and ask:

```text
请使用 dpa-review skill，从客户侧审查这份 DPA。我们是采购方，生产上线使用。请按 skill 的阶段流程输出。
```

If you want the Skill to proceed despite missing review-profile facts, say that explicitly:

```text
可以按可见文本和明确假设推进，缺失事实标为 unknown。
```

## Expected Behavior

- If required review-profile facts are missing, the Skill should ask cold-start questions first.
- If assumptions are authorized, the Skill should mark unknown facts and avoid final signing confidence.
- Stage 1 should cover material completeness and data processing overview.
- Stage 2 should cover issue identification and term-by-term review.
- Stage 3 should provide text modification suggestions.
- Stage 4 derived outputs should be generated only when requested or when the one-shot instruction clearly includes them.

## Important Limitations

This Skill is not legal advice. It is an open-source first-pass review workflow and does not replace counsel, live regulatory research, vendor intelligence, or organization-specific policy review.
