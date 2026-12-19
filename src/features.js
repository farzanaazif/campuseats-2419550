// Pure function: filter menu items by name (case-insensitive).
// Same input always gives the same output, so it is easy to unit test.
export function searchMenu(items, query) {
  const q = (query || '').trim().toLowerCase()
  if (!q) return items
  return items.filter((item) =>
    (item.name || '').toLowerCase().includes(q)
  )
}