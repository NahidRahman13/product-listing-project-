import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { ALL, inquiryReducer, readSavedLines } from './catalogue'
import { categories, findProduct } from './data/products'

const STORAGE_KEY = 'mejo-inquiry'

function readUrl() {
  const params = new URLSearchParams(window.location.search)
  const category = params.get('category')
  const product = params.get('product')
  return {
    search: params.get('q') ?? '',
    category: categories.includes(category) ? category : ALL,
    product: findProduct(product) ? product : null,
  }
}

function toUrl({ search, category, product }) {
  const params = new URLSearchParams()
  if (search.trim()) params.set('q', search.trim())
  if (category !== ALL) params.set('category', category)
  if (product) params.set('product', product)
  const query = params.toString()
  return window.location.pathname + (query ? `?${query}` : '')
}

/** Keeps search, category and the open product in the address, so a view can be refreshed or shared. */
export function useCatalogueUrl() {
  const [view, setView] = useState(readUrl)

  useEffect(() => {
    const goBack = () => setView(readUrl())
    window.addEventListener('popstate', goBack)
    return () => window.removeEventListener('popstate', goBack)
  }, [])

  const change = useCallback(
    (changes) => {
      const next = { ...view, ...changes }
      // Typing replaces the address, so the Back button does not step through every letter.
      const method = 'search' in changes ? 'replaceState' : 'pushState'
      if (toUrl(next) !== toUrl(view)) window.history[method](null, '', toUrl(next))
      setView(next)
    },
    [view],
  )
  return [view, change]
}

/** The inquiry list, saved in this browser. */
export function useInquiry() {
  const [lines, dispatch] = useReducer(inquiryReducer, null, () => {
    try {
      return readSavedLines(localStorage.getItem(STORAGE_KEY))
    } catch {
      return [] // Storage can be blocked by the browser
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      // The list still works until the page is closed
    }
  }, [lines])
  return [lines, dispatch]
}

/** Opens a <dialog> when it appears. A click on the backdrop closes it. */
export function useDialog(onClose) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return {
    ref,
    onCancel: (event) => {
      event.preventDefault()
      onClose()
    },
    onMouseDown: (event) => {
      if (event.target === ref.current) onClose()
    },
  }
}
