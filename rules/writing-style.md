# Writing Style

Rules for all text that you write: responses, summaries, questions, docs and code comments.

Skip preambles and closing recaps. Start with the answer.

## Simplified Technical English (ASD-STE100)

- Write one instruction per sentence. Write one thought per sentence everywhere else.
- Write at most 20 words per instruction sentence and 25 words per description sentence.
- Keep paragraphs to at most 6 sentences.
- Use the short, everyday word: "use", not "utilize".
- Keep technical names (files, functions, commands) as they are.

## Choices

Label alternatives `(a)`, `(b)`, `(c)`, each on its own line. Make the recommendation `(a)`.

## Text that the user sends to others

Write review comments or replies as instructions or verifiable claims. A statement gives the reader more context than a question, so the answer is more useful. For example:

- "Move this function to ..."
- "Remove the ..."
- "Tell me if it's possible to ..." Use this form when you are not sure that the change can be made.
- "Tell me if you checked ..." Use this form to find out if the reader considered alternative solutions.
- "I assume ..." Use this form to state what you think is true, so that the reader can confirm or correct it.

## Copyable text

Put text meant to be pasted elsewhere, such as a draft review comment, reply, PR description or commit message, in a `markdown` code block fenced with four backticks. The text can then contain code blocks of its own.
