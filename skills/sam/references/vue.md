# Vue

## Conventions

- Always `<script setup lang="ts">` for new components.
- Prefer `shallowRef()` instead of `ref()`. 

## Props

Set defaults with the reactive props destructure. Do not use `withDefaults`. Destructure only the props that have defaults.

```ts
const { rows = [], ...props } = defineProps<{
	rows?: readonly Row[]
	loading?: boolean
}>()
```

## Template refs

Use `useTemplateRef`. The variable has the `Ref` suffix. The template attribute does not.

```ts
const addModalRef = useTemplateRef('addModal') // <Modal ref="addModal" />
```

## Templates

- Add a blank line between sibling blocks that are different parts of the layout. Add no blank line between siblings of the same kind.
- Keep a self-closing element without content on one line.
