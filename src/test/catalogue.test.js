import { clampQuantity, filterProducts, groupByCategory, inquiryReducer, inquiryText, mailLink, plural, readSavedLines } from '../catalogue'
import { categories, productImage, products } from '../data/products'

const ids = (list) => list.map((product) => product.id)

describe('product data', () => {
  it('is complete', () => {
    expect(new Set(ids(products)).size).toBe(products.length)
    for (const product of products) {
      expect(categories).toContain(product.category)
      expect(productImage(product.id), product.id).toBeTruthy()
      expect(product.packs.length).toBeGreaterThan(0)
    }
    expect(groupByCategory(products).map((group) => group.category)).toEqual(categories)
  })
})

describe('search', () => {
  it('needs every word, in any order and case', () => {
    expect(ids(filterProducts('OIL mustard'))).toEqual(['mustard-oil', 'mustard-oil-tin'])
    expect(filterProducts('mustard cola')).toEqual([])
  })
  it('matches the start of words only', () => {
    expect(ids(filterProducts('oil'))).toEqual(['soyabean-oil', 'mustard-oil', 'mustard-oil-tin'])
    expect(ids(filterProducts('coi'))).toEqual(['super-power-coil', 'power-booster-coil'])
  })
  it('finds sizes with and without a space', () => {
    expect(ids(filterProducts('750ml'))).toEqual(['toilet-cleaner', 'tiles-cleaner'])
    expect(filterProducts('750 ml')).toEqual(filterProducts('750ml'))
  })
  it('works together with a category', () => {
    expect(ids(filterProducts('orange', 'Beverages'))).toEqual(['orange', 'litchi-orange'])
    expect(filterProducts('orange', 'Personal Care')).toEqual([])
    expect(filterProducts('  ')).toHaveLength(products.length)
  })
})

describe('inquiry list', () => {
  const cola = { id: 'cola', pack: 0, quantity: 2 }

  it('adds the same pack size to one line, and another size to a new line', () => {
    let lines = inquiryReducer([], { type: 'add', ...cola })
    lines = inquiryReducer(lines, { type: 'add', ...cola })
    lines = inquiryReducer(lines, { type: 'add', ...cola, pack: 2 })
    expect(lines).toEqual([{ ...cola, quantity: 4 }, { ...cola, pack: 2 }])
    expect(inquiryReducer(lines, { type: 'remove', id: 'cola', pack: 0 })).toEqual([{ ...cola, pack: 2 }])
  })
  it('keeps quantities between 1 and 999', () => {
    expect([0, -5, 'abc', 2.9, 5000].map(clampQuantity)).toEqual([1, 1, 1, 2, 999])
  })
  it('ignores damaged or outdated saved lists', () => {
    expect(readSavedLines(null)).toEqual([])
    expect(readSavedLines('{oops')).toEqual([])
    expect(readSavedLines('{"a":1}')).toEqual([])
    expect(readSavedLines(JSON.stringify([cola, null, { id: 'gone', pack: 0, quantity: 1 }, { id: 'cola', pack: 9, quantity: 1 }]))).toEqual([cola])
  })
  it('writes a message with sizes and cartons', () => {
    const text = inquiryText([cola, { id: 'super-power-coil', pack: 0, quantity: 1 }], { name: ' Karim ', shop: '', note: '' })
    expect(text).toContain('1. Mejo Cola, 250 ml: 2 cases (24 bottles per case)')
    expect(text).toContain('2. Mejo Super Power Coil, Box of 10: 1 carton (30 boxes per carton)')
    expect(text).toMatch(/Name: Karim$/)
    expect(new URL(mailLink('a@example.com', 'x & y\nz')).searchParams.get('body')).toBe('x & y\r\nz')
  })
  it('makes plurals', () => {
    expect([plural(1, 'box'), plural(2, 'box'), plural(1728, 'bottle')]).toEqual(['1 box', '2 boxes', '1,728 bottles'])
  })
})
