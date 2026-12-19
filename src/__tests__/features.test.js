import { describe, it, expect } from 'vitest'
import { searchMenu } from '../features.js'


const items = [
  { id: '1', name: 'Nasi Ayam Gepuk' },
  { id: '2', name: 'Nasi Ayam' },
  { id: '3', name: 'Nasi Kukus' },
]

describe('searchMenu', () => {
  // Case 1: Match — searching a word returns the matching item
  it('returns matching items when the name matches', () => {
    const result = searchMenu(items, 'gepuk')
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Nasi Ayam Gepuk')
  })

  // Case 2: No match — searching an item that does not exist returns an empty list
  it('returns an empty array when nothing matches', () => {
    const result = searchMenu(items, 'Roti Canai')
    expect(result).toEqual([])
  })

  // Case 3: Upper/lower case — search should ignore capital letters
  it('ignores upper/lower case', () => {
    // Searching lowercase 'nasi' should still match 'Nasi Ayam Gepuk','Nasi Ayam','Nasi Kukus'
    const result = searchMenu(items, 'nasi')
    expect(result).toHaveLength(3)
    expect(result.map((item) => item.name)).toEqual(['Nasi Ayam Gepuk', 'Nasi Ayam', 'Nasi Kukus'])
  })

  // Extra edge case: empty search / spaces only returns the full menu
  it('returns all items when the search query is empty', () => {
    expect(searchMenu(items, '')).toHaveLength(3)
    expect(searchMenu(items, '   ')).toHaveLength(3)
  })
})