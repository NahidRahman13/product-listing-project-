import { ALL, filterProducts } from '../catalogue'
import { categories } from '../data/products'

const Filters = ({ search, category, onChange }) => (
  <search className="filters">
    <label className="search">
      <span>Search products</span>
      <input type="search" value={search} placeholder="Try orange or 500 ml" onChange={(event) => onChange({ search: event.target.value })} />
    </label>
    <div className="categories" role="group" aria-label="Category">
      {[ALL, ...categories].map((name) => (
        <button key={name} type="button" aria-pressed={name === category} onClick={() => onChange({ category: name })}>
          {name} <span className="count">{filterProducts(search, name).length}</span>
        </button>
      ))}
    </div>
  </search>
)

export default Filters
