# Single-File Components

Write a component as one `.vue` file in the order script, template, style.

## Script

- Use `<script setup lang="ts">`.
- Use `const props = defineProps<...>()`. Destructure only when a prop has a default, and then only the props that have defaults. Add a `...props` rest only when the script reads a prop without a default.
- Use `defineModel()` for `v-model`.
- Use `ref()` for a primitive. Use `shallowRef()` for an object or array that needs no deep reactivity.
- Use `useTemplateRef()`. The variable has the `Ref` suffix. The template attribute does not.
- Use a shared composable, such as `createSharedComposable()`, when the page and the data composable must read the same state.

```vue
<script setup lang="ts">
const { rows = [] } = defineProps<{
  title: string
  rows?: readonly Row[]
  loading?: boolean
}>()

const model = defineModel<string[]>({ default: () => [] }) // returns a writable ref

const query = ref('')
const modalRef = useTemplateRef('modal') // <Modal ref="modal" />
</script>
```

## Template

- Use a plain `<div>` with a BEM class for each block element. Keep native elements that behave differently, such as `<button>`, `<label>` and `<ul>`.
- Add no `aria-*`, `role=` or sr-only markup. Native elements are still preferred.
- Put text on its own line inside a block element. Text inside an inline element, such as `<strong>`, `<em>` or `<a>`, can stay on the same line.
- Add a blank line between sibling blocks that are different parts of the layout. Add no blank line between siblings of the same kind.
- Keep a self-closing element without content on one line.
- Start the name of a handler bound in the template with `on`, then the event: `@click="onClick"`, `@select="onSelect"`.
- Use `v-html` only for trusted content. Never use it for content from users.
- Use `v-show` for an element that toggles often. Use `v-if` for an element that is usually hidden or slow to render.

```vue
<template>
  <div class="milestone">
    <Icon name="check" size="20" />

    <div class="milestone__text">
      <div class="milestone__title">
        {{ title }}
      </div>

      <input v-model="query" class="milestone__search" />
    </div>

    <div
      v-for="row in rows"
      :key="row.id"
      class="milestone__row"
    >
      {{ row.name }}
    </div>

    <Modal ref="modal" />
  </div>
</template>
```

## Style

- Write each BEM class name in full, so that a search for the class finds its style. Nest only for combinators and states.

```vue
<style lang="scss" scoped>
.milestone__title {
  font-weight: 600;

  &:hover {
    color: var(--primary);
  }
}
</style>
```
