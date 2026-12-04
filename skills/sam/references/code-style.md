# Code Style

Rules for JavaScript and TypeScript.

## Equality

Always use `===` and `!==`.

## Arrow functions

Use an implicit return only for a short value on the same line as `=>`. Otherwise use a block body with `return`.

## Naming

A boolean is affirmative and starts with `is` first (`isLoading`,`isAny*`, `isSome*`, `isAll*`, `isEvery*`), then `has`, `can` or `should`.

Boolean component props have no prefix: `loading`, `disabled`, `rounded`.
