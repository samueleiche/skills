# Code Style

Rules for JavaScript and TypeScript.

## Equality

Always use `===` and `!==`.

## Functions

Prefer a `function` declaration to a multi-line arrow function in a `const`.

In an arrow function, use an implicit return only for a short value on the same line as `=>`. Otherwise use a block body with `return`. This includes a body that wraps to the next line or needs parentheses, such as a ternary in a `computed`.

```ts
const note = computed(() => {
	return isDone.value ? $gettext('Done') : undefined
})
```

## Type casts

Do not start a statement with a type cast. Give the cast a name first: `const input = event.target as HTMLInputElement`, not `;(event.target as HTMLInputElement).value`.

## Naming

A boolean is affirmative and starts with `is` first (`isLoading`,`isAny*`, `isSome*`, `isAll*`, `isEvery*`), then `has`, `can` or `should`.

Boolean component props have no prefix: `loading`, `disabled`, `rounded`.

## Files

Name a utility file for its subject: `formatPeriod.ts`, `timeRounding.ts`. Do not make an all-in-one `helpers.ts`, `utils.ts` or `fooUtils.ts`.
