# QA rubric

- Correctness: for each requirement, does the diff do what it says?
- Scope: changes that no requirement asks for.
- Edge cases, error handling and async problems.
- Regressions: read the callers and the users of each changed function, component and query. Compare with the base and state the baseline.
- Tests: missing tests, and tests that check the implementation instead of the behaviour.
