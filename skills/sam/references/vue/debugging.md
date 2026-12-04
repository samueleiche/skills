# Vue Debugging

## Find the cause

- Log why a component renders again with `onRenderTriggered()`. Log what it reads with `onRenderTracked()`.
- Log why a computed or watcher runs again with the `onTrigger` option.
- Catch errors and warnings of the whole app with `app.config.errorHandler` and `app.config.warnHandler`.
- Compare a reactive object with a plain object through `toRaw()`.

```ts
onRenderTriggered((event) => {
  console.log(event.key, event.type, event.target)
})

const visibleRows = computed(() => rows.filter((row) => row.isVisible), {
  onTrigger: (event) => console.log(event.key, event.type),
})
```
