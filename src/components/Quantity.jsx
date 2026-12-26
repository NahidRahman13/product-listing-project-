import { useState } from 'react'
import { clampQuantity, MAX_QUANTITY } from '../catalogue'

/** A number field with minus and plus. The field may be empty while the person is typing. */
const Quantity = ({ label, value, onChange }) => {
  const [draft, setDraft] = useState(null)
  return (
    <div className="quantity" role="group" aria-label={label}>
      <button type="button" aria-label="One less" disabled={value <= 1} onClick={() => onChange(clampQuantity(value - 1))}>
        −
      </button>
      <input
        inputMode="numeric"
        aria-label={label}
        value={draft ?? value}
        onChange={(event) => {
          const text = event.target.value.replace(/\D/g, '').slice(0, 3)
          setDraft(text)
          if (Number(text) > 0) onChange(clampQuantity(text))
        }}
        onBlur={() => setDraft(null)}
      />
      <button type="button" aria-label="One more" disabled={value >= MAX_QUANTITY} onClick={() => onChange(clampQuantity(value + 1))}>
        +
      </button>
    </div>
  )
}

export default Quantity
