import { categories, findProduct, products } from './data/products'

export const ALL = 'All products'
export const MAX_QUANTITY = 999

const words = (text) => text.toLowerCase().split(/\s+/).filter(Boolean)

/** Every word must start a word in the name, category, description or a pack size, so "oil" does not find "coil". */
export function filterProducts(search, category = ALL) {
  return products.filter((product) => {
    if (category !== ALL && product.category !== category) return false
    const text = [product.name, product.category, product.description, ...product.packs.map((pack) => pack.size)].join(' ').toLowerCase()
    const joined = text.replace(/(\d) (?=[a-z])/g, '$1') // "500ml" also finds "500 ml"
    const all = ` ${text} ${joined}`
    return words(search).every((word) => all.includes(` ${word}`) || all.includes(`-${word}`))
  })
}

/** Groups products by category, in catalogue order, without empty groups. */
export function groupByCategory(list) {
  return categories
    .map((category) => ({ category, items: list.filter((product) => product.category === category) }))
    .filter((group) => group.items.length > 0)
}

export function plural(count, word) {
  if (count === 1) return `1 ${word}`
  return `${count.toLocaleString('en-US')} ${word}${/(x|s|ch)$/.test(word) ? 'es' : 's'}`
}

export const describePack = (pack) => `${plural(pack.count, pack.item)} per ${pack.outer}`

export function clampQuantity(value) {
  const number = Math.floor(Number(value))
  return Number.isFinite(number) ? Math.min(MAX_QUANTITY, Math.max(1, number)) : 1
}

/* The inquiry list: an array of { id, pack, quantity }, where pack is the index of the pack size. */

const sameLine = (a, b) => a.id === b.id && a.pack === b.pack

export function inquiryReducer(lines, action) {
  switch (action.type) {
    case 'add': {
      const { type: _, ...line } = action
      const current = lines.find((item) => sameLine(item, line))
      if (!current) return [...lines, { ...line, quantity: clampQuantity(line.quantity) }]
      return lines.map((item) => (item === current ? { ...item, quantity: clampQuantity(item.quantity + line.quantity) } : item))
    }
    case 'change':
      return lines.map((item) => (sameLine(item, action) ? { ...item, quantity: clampQuantity(action.quantity) } : item))
    case 'remove':
      return lines.filter((item) => !sameLine(item, action))
    case 'clear':
      return []
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}

/** Saved lists can be old or damaged, so keep only lines that still match a product and pack size. */
export function readSavedLines(text) {
  try {
    const saved = JSON.parse(text)
    if (!Array.isArray(saved)) return []
    return saved
      .filter((line) => findProduct(line?.id)?.packs[line.pack])
      .map(({ id, pack, quantity }) => ({ id, pack, quantity: clampQuantity(quantity) }))
  } catch {
    return []
  }
}

export function inquiryText(lines, { name = '', shop = '', note = '' } = {}) {
  const items = lines.map((line, index) => {
    const product = findProduct(line.id)
    const pack = product.packs[line.pack]
    return `${index + 1}. ${product.name}, ${pack.size}: ${plural(line.quantity, pack.outer)} (${describePack(pack)})`
  })
  const sender = [name.trim() && `Name: ${name.trim()}`, shop.trim() && `Shop and area: ${shop.trim()}`, note.trim() && `Note: ${note.trim()}`]
  return ['Hello, please send me the price and delivery time for:', '', ...items, '', ...sender.filter(Boolean)].join('\n').trim()
}

export const mailLink = (email, text) => `mailto:${email}?subject=${encodeURIComponent('Mejo product inquiry')}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`
