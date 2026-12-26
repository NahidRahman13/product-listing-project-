import { useState } from 'react'
import { describePack, plural } from '../catalogue'
import { productImage } from '../data/products'
import { useDialog } from '../hooks'
import Quantity from './Quantity'

const ProductDialog = ({ product, onAdd, onClose }) => {
  const dialog = useDialog(onClose)
  const [packIndex, setPackIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const pack = product.packs[packIndex]

  const submit = (event) => {
    event.preventDefault()
    onAdd({ id: product.id, pack: packIndex, quantity })
  }

  return (
    <dialog className="product" aria-labelledby="product-name" {...dialog}>
      <div className="inside">
        <div className="picture">
          <img src={productImage(product.id)} alt={product.name} />
        </div>
        <form onSubmit={submit}>
          <h2 id="product-name">{product.name}</h2>
          <p>{product.description}</p>
          <fieldset>
            <legend>Pack size</legend>
            {product.packs.map((item, index) => (
              <label key={index} className="pack">
                <input type="radio" name="pack" checked={index === packIndex} onChange={() => setPackIndex(index)} />
                <span>{item.size}</span>
                <span>{describePack(item)}</span>
              </label>
            ))}
          </fieldset>
          <div className="amount">
            <Quantity label={`Number of ${plural(2, pack.outer).slice(2)}`} value={quantity} onChange={setQuantity} />
            <p aria-live="polite">
              {plural(quantity, pack.outer)} = <strong>{plural(quantity * pack.count, pack.item)}</strong>
            </p>
          </div>
          <button type="submit" className="main">
            Add to inquiry list
          </button>
        </form>
        <button type="button" className="close" aria-label="Close" onClick={onClose}>
          ×
        </button>
      </div>
    </dialog>
  )
}

export default ProductDialog
