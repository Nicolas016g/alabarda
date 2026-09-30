---
name: no-comments
description: Comment convention for this repository. Code carries no comments except in the specific cases listed here. Use it ALWAYS when writing, editing, refactoring or reviewing any source file (.rs, .sql, .toml, .ts, .py, etc.) in this project, and whenever deciding if a comment should be added, kept or removed.
---

# Code without comments

The default in this repository is **no comments**. That includes doc comments
(`///`, `//!`, docstrings, JSDoc). An item being public is not a reason to document it.

Code should explain itself through naming. A comment is debt: it ages, it lies after a
refactor, and nothing tests it.

## The test before writing a comment

> If I delete this comment, does someone break the code or waste time?

**No** then delete it. **Yes** then write it, and explain the _why_, never the _what_.

## Exceptions, when a comment stays

Only these. If the case is not on the list, it is not an exception.

1. **A non-obvious constraint the code does not express.** A pinned version, an order
   of operations that looks arbitrary, a workaround for a third-party bug. Without the
   comment someone "fixes" it and breaks it.

   ```toml
   # Newer versions use edition2024 (needs Cargo >= 1.85); this project is on Rust 1.82.
   base64ct = ">=1.6, <1.8"
   ```

2. **Tool-required directives**, which only work as comments: `// SAFETY:` on an
   `unsafe` block, `// eslint-disable-next-line`, `# type: ignore`, `# noqa`,
   `// TODO(TICKET-123)`. Attributes like `#[allow(...)]` are not comments and follow
   the normal rules.

3. **An external reference** that defines a format and does not fit in a name: a link
   to an EIP, RFC, issue or spec section.

4. **Legal or licence header** required by the project or a dependency.

5. **An explicit request from the user** in that task.

## What never justifies a comment

- Restating the code: `// increment the counter`, `// return the result`.
- A doc comment on a public item just because it is public.
- Section separators: `// ---- helpers ----`.
- Commented-out code. Delete it, the history is in git.
- Compensating for a bad name. Rename it.
- Narrating the steps of a function (`// 1. fetch`, `// 2. convert`, `// 3. save`).
  If it needs a script, extract functions with those names.

## Instead of commenting

| The urge to comment             | Do this                                                         |
| ------------------------------- | --------------------------------------------------------------- |
| Explain what a block does       | Extract a function with that name                               |
| Explain a magic value           | A named constant                                                |
| Explain a parameter             | Rename it, or use a type that only accepts valid input          |
| Explain an edge case            | The user has to ask for a test, so put it in the commit message |
| Explain why the change was made | Commit message or PR description                                |

## When editing existing code

- Do not add new comments that fall outside the exceptions.
- Do not remove existing comments that are outside the scope of what was asked.
  Comment cleanup is its own task, not a side effect.
- If you change the code a comment describes, update or delete that comment with it.
  A stale comment is worse than no comment.
