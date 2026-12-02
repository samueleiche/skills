# Architect rubric

- Repo rules that the diff breaks. Name the file and the rule.
- Patterns that the repo already uses for the same kind of problem.
- Breaking changes for existing callers.
- Structure: code that changes together lives together, and no module only passes calls through.
- Performance: queries or requests in a loop, and work that grows with the size of the data.
- Suggest only what the requirements need. Do not ask for an abstraction for a case that is not in the requirements.
