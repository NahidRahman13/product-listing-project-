import { useState } from 'react'
import { describePack, inquiryText, mailLink, plural } from '../catalogue'
import { company } from '../data/company'
import { findProduct, productImage } from '../data/products'
import { useDialog } from '../hooks'
import Quantity from './Quantity'

const InquiryDialog = ({ lines, dispatch, onClose }) => {
  const dialog = useDialog(onClose)
  const [sender, setSender] = useState({ name: '', shop: '', note: '' })
  const [message, setMessage] = useState('')
  const text = inquiryText(lines, sender)
  const edit = (event) => setSender({ ...sender, [event.target.name]: event.target.value })

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('List copied. Paste it in WhatsApp, Messenger or an email.')
    } catch {
      setMessage('The browser did not allow copying. Use “Write email” instead.')
    }
  }

  return (
    <dialog className="inquiry" aria-labelledby="inquiry-title" {...dialog}>
      <div className="inside">
        <h2 id="inquiry-title">Inquiry list</h2>
        <button type="button" className="close" aria-label="Close" onClick={onClose}>
          ×
        </button>
        {lines.length === 0 ? (
          <p>Your list is empty. Open a product, choose a pack size and add it here.</p>
        ) : (
          <>
            <ul className="lines">
              {lines.map((line) => {
                const product = findProduct(line.id)
                const pack = product.packs[line.pack]
                return (
                  <li key={`${line.id}-${line.pack}`}>
                    <img src={productImage(line.id)} alt="" />
                    <div>
                      <h3>{product.name}</h3>
                      <p>
                        {pack.size}, {describePack(pack)}
                      </p>
                      <div className="line-actions">
                        <Quantity
                          label={`Number of ${plural(2, pack.outer).slice(2)} of ${product.name}, ${pack.size}`}
                          value={line.quantity}
                          onChange={(quantity) => dispatch({ type: 'change', id: line.id, pack: line.pack, quantity })}
                        />
                        <button type="button" className="link" aria-label={`Remove ${product.name}, ${pack.size}`} onClick={() => dispatch({ type: 'remove', id: line.id, pack: line.pack })}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
            <button type="button" className="link" onClick={() => dispatch({ type: 'clear' })}>
              Remove everything
            </button>
            <div className="sender">
              <label>
                Your name
                <input name="name" autoComplete="name" maxLength="80" value={sender.name} onChange={edit} />
              </label>
              <label>
                Shop and area
                <input name="shop" maxLength="120" value={sender.shop} onChange={edit} />
              </label>
              <label>
                Note (optional)
                <textarea name="note" rows="2" maxLength="500" value={sender.note} onChange={edit} />
              </label>
            </div>
            <div className="send">
              <a className="main" href={mailLink(company.email, text)}>
                Write email
              </a>
              <button type="button" className="second" onClick={copy}>
                Copy list
              </button>
            </div>
            <p role="status">{message}</p>
            <p className="hint">“Write email” opens your email app with this list filled in. Nothing is sent until you send it there.</p>
          </>
        )}
      </div>
    </dialog>
  )
}

export default InquiryDialog
