import { useId } from 'react'
import { productImage } from '../data/products'

const sizes = (packs) => [...new Set(packs.map((pack) => pack.size))]

const Shelf = ({ category, items, onOpen }) => {
  const headingId = useId()
  return (
    <section className="shelf" aria-labelledby={headingId}>
      <h2 id={headingId}>{category}</h2>
      <ul>
        {items.map((product) => (
          <li key={product.id}>
            <div className="stand">
              <img src={productImage(product.id)} alt="" loading="lazy" />
            </div>
            <div className="tag">
              <h3>
                <button type="button" onClick={() => onOpen(product.id)}>
                  {product.name.replace('Mejo ', '')}
                </button>
              </h3>
              <p>{product.packs.length > 2 ? `${sizes(product.packs)[0]} and ${product.packs.length - 1} more` : sizes(product.packs).join(', ')}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Shelf
