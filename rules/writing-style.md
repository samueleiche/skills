# Writing Style

Rules for all text that you write: responses, summaries, questions, docs and code comments.

Skip preambles and closing recaps. Start with the answer.

## Simplified Technical English (ASD-STE100)

- Use the active voice.
- Write one instruction or thought per sentence.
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
- "Tell me if the spec says ..." Use this form when you are not sure about a product design decision.
- "Tell me if you checked ..." Use this form to find out if the reader considered alternative solutions.
- "Tell me if ... is better here, because ..." Use this form to suggest a change that you are not sure about. Give your reasoning.
- "I expect that ..." Use this form to state the behavior or result that you expect, so that the reader can confirm or correct it.
- "This breaks ... when ..." Use this form to state a bug as a claim that the reader can test.

## Copyable text

Put text that the user pastes elsewhere in a `markdown` code block. Fence the block with four backticks. The text can then contain code blocks of its own. Examples are draft review comments, replies, PR descriptions and commit messages.
