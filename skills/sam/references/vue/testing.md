# Vue Testing

## Pinia

- Configure `globals: true` in Vitest.
- Initialize store inside each test to get fresh state.

```ts
// SearchField.test.ts
it('searches with the query', async () => {
  const wrapper = mount(SearchField, {
    global: {
      plugins: [
        createTestingPinia({
          initialState: { search: { recentQueries: ['crane'] } },
        }),
      ],
    },
  })
  const searchStore = useSearchStore()

  await wrapper.find('[data-test="search-input"]').setValue('crane')
  await wrapper.find('[data-test="search-button"]').trigger('click')

  expect(searchStore.search).toHaveBeenCalledWith('crane')
})
```

```ts
// useSearchStore.test.ts
describe('useSearchStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('clears the recent queries', () => {
    const searchStore = useSearchStore()
    searchStore.recentQueries = ['crane']

    searchStore.clearRecentQueries()

    expect(searchStore.recentQueries).toEqual([])
  })
})
```

## Composables

- Test a composable that uses lifecycle hooks or `inject` with the `withSetup()` helper.
- Clean up by unmounting the test app after each test.

```ts
// test-utils.ts
import { createApp } from 'vue'

export function withSetup<T>(composable: () => T, options: { provide?: Record<string | symbol, unknown> } = {}) {
  const { provide = {} } = options
  let result!: T

  const app = createApp({
    setup() {
      result = composable()

      return () => {}
    },
  })

  for (const key of Reflect.ownKeys(provide)) {
    app.provide(key, provide[key])
  }

  app.mount(document.createElement('div'))

  return { result, testApp: app }
}
```

```ts
// useFetch.test.ts
import { describe, it, expect, vi, afterEach } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import type { App } from 'vue'
import { withSetup } from './test-utils'
import { useFetch } from './useFetch'

describe('useFetch', () => {
  let app: App | undefined
  const mockApiClient = { get: vi.fn() }

  afterEach(() => {
    app?.unmount()
  })

  it('fetches data on mount', async () => {
    mockApiClient.get.mockResolvedValue({ data: { id: 1, name: 'Test' } })

    const { result, testApp } = withSetup(() => useFetch('/api/test'), {
      provide: { apiClient: mockApiClient },
    })
    app = testApp

    await flushPromises()

    expect(result.data.value).toEqual({ id: 1, name: 'Test' })
    expect(result.loading.value).toBe(false)
    expect(result.error.value).toBeNull()
  })
})
```
