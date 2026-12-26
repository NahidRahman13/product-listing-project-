import { useEffect, useState } from 'react'
import logo from './assets/logo.webp'
import { ALL, filterProducts, groupByCategory, plural } from './catalogue'
import Filters from './components/Filters'
import InquiryDialog from './components/InquiryDialog'
import ProductDialog from './components/ProductDialog'
import Shelf from './components/Shelf'
import { company } from './data/company'
import { categories, findProduct, products } from './data/products'
import { useCatalogueUrl, useInquiry } from './hooks'

const App = () => {
  const [view, changeView] = useCatalogueUrl()
  const [lines, dispatch] = useInquiry()
  const [listOpen, setListOpen] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [message])

  const shown = filterProducts(view.search, view.category)
  const openProduct = findProduct(view.product)
  const closeProduct = () => changeView({ product: null })

  const add = (line) => {
    dispatch({ type: 'add', ...line })
    setMessage(`${findProduct(line.id).name} added to your inquiry list.`)
    closeProduct()
  }

  return (
    <>
      <header>
        <img src={logo} alt="Mejo" width="104" />
        <p>{company.name}</p>
        <button type="button" className="main" onClick={() => setListOpen(true)}>
          Inquiry list <span className="count">{lines.length}</span>
        </button>
      </header>

      <main>
        <div className="intro">
          <h1>Good food, good health</h1>
          <p>
            Mejo makes {products.length} products in {categories.length} categories. Open one to see how many come in a carton, then build a list and ask our office for the price.
          </p>
        </div>

        <Filters search={view.search} category={view.category} onChange={changeView} />
        <p className="result" role="status">
          {shown.length === products.length ? '' : `${plural(shown.length, 'product')} found`}
        </p>

        {groupByCategory(shown).map((group) => (
          <Shelf key={group.category} {...group} onOpen={(product) => changeView({ product })} />
        ))}
        {shown.length === 0 && (
          <div className="empty">
            <h2>Nothing on this shelf</h2>
            <p>Check the spelling, or look through all products.</p>
            <button type="button" className="second" onClick={() => changeView({ search: '', category: ALL })}>
              Show all products
            </button>
          </div>
        )}
      </main>

      <footer>
        <p>{company.name}</p>
        <address>
          Office: {company.address}
          <br />
          Factory: {company.factory}
          <br />
          <a href={`tel:+88${company.phone}`}>{company.phone}</a>
          <br />
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </address>
      </footer>

      <p className="toast" role="status">
        {message}
      </p>
      {openProduct && <ProductDialog key={openProduct.id} product={openProduct} onAdd={add} onClose={closeProduct} />}
      {listOpen && <InquiryDialog lines={lines} dispatch={dispatch} onClose={() => setListOpen(false)} />}
    </>
  )
}

export default App
