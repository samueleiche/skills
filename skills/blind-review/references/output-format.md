# Output format

- One line per finding: `file:line` in the new file, severity, label, the flag `pre-existing` if it applies, the claim in one sentence, the evidence (the code path or the rule it breaks), the expected behaviour, the suggested fix.
- Expected behaviour: one sentence, with its source (the requirement, the repo rule or the baseline). If no source gives it, write the question that I must answer instead.
- Suggested fix: one direction in one or two sentences. If it depends on that question, give the fix for each answer.
- Severity:
  - critical: data loss, a security hole, or a requirement that is missing or fails in the usual case.
  - major: a requirement that fails in an edge case, wrong behaviour in a usual case that no requirement covers, a broken repo rule, or a breaking change.
  - minor: all else.
- Label: `bug`, `behaviour change`, `requirement`, `design`, `rule` or `test`.
- No fix code. Say that a repro comes from the code path and was not run.
- If there are no findings, say so.
